# AI GLB Pipeline Steps, Normalization Code & 5 Studio Light-Tent Presets

Detailed CLI stages, normalization code, and lighting tables migrated from `ai-glb-to-webgpu/SKILL.md` for on-demand reference.

---

## 1. Exact `gltf-transform` Sequence (Inside `optimize-ai-glb.sh`)

1. **Inspect baseline:**
   ```bash
   npx @gltf-transform/cli inspect raw.glb
   ```
2. **Weld & Decimate (target `<= 35k` tris):**
   ```bash
   npx @gltf-transform/cli weld raw.glb step1.glb
   npx @gltf-transform/cli simplify step1.glb step2.glb --ratio 0.35 --error 0.001
   ```
3. **Prune unused nodes & deduplicate accessors/materials:**
   ```bash
   npx @gltf-transform/cli prune step2.glb step3.glb
   npx @gltf-transform/cli dedup step3.glb step4.glb
   ```
4. **Texture Resize (`<= 1024px`) + WebP or KTX2:**
   ```bash
   # Universal fast path (~70-85% texture savings):
   npx @gltf-transform/cli webp step4.glb step5.glb --width 1024 --height 1024 --quality 84

   # GPU-resident VRAM path (requires KTX-Software toktx + KTX2Loader):
   # npx @gltf-transform/cli uastc step4.glb step5.glb --level 2 --zstd 18
   # npx @gltf-transform/cli etc1s step4.glb step5.glb --quality 192
   ```
5. **Meshopt Quantization & Compression (`EXT_meshopt_compression`):**
   ```bash
   npx @gltf-transform/cli meshopt step5.glb hero-opt.glb --level medium
   ```
   *Why Meshopt over Draco for mobile heroes?* Meshopt decodes 3–5× faster in WASM (`~15 KB gz` decoder), preserves vertex cache locality, and supports morph targets and skinning cleanly.

---

## 2. Center, Ground & Uniform-Scale Normalization (`Y = 0`)

```js
import { Box3, Vector3, Group } from "three/webgpu";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

export function normalizeHeroGLB(gltfScene, targetExtent = 2.0) {
  const wrapper = new Group();
  wrapper.add(gltfScene);

  gltfScene.updateMatrixWorld(true);
  const box = new Box3().setFromObject(gltfScene);
  const size = new Vector3();
  const center = new Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxAxis = Math.max(size.x, size.y, size.z, 1e-4);
  const scale = targetExtent / maxAxis;

  gltfScene.scale.multiplyScalar(scale);
  gltfScene.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);

  gltfScene.traverse((node) => {
    if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = true;
      if (node.material && "envMapIntensity" in node.material) {
        node.material.envMapIntensity = 1.15;
      }
    }
  });

  return { wrapper, normalizedHeight: size.y * scale };
}

export async function loadOptimizedHero(url) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  return normalizeHeroGLB(gltf.scene, 2.0);
}
```

---

## 3. Five Studio Light-Tent Presets (`ACESFilmic` + Zero External `.hdr`)

Every preset drives procedural `PMREMGenerator` softbox panels + 3-point lights:

| # | Preset Name | Backdrop Hex | Key Light (Cool/Neutral) | Warm / Accent Rim | Exposure | Best For |
|---|---|---|---|---|---:|---|
| 1 | **Obsidian Rim** | `#07090F` | `#EAF2FF` (`2.25`) | `#FFB36B` (`1.15`) | `1.08` | Hardware, AI devices, audio, dark SaaS |
| 2 | **Porcelain Cyclorama** | `#ECEFF4` | `#FFF6EA` (`2.40`) | `#8AB8FF` (`0.72`) | `1.04` | Sneakers, ceramics, consumer DTC, light heroes |
| 3 | **Amber Foundry** | `#0C0907` | `#FFE6C8` (`2.15`) | `#FF7E3B` (`1.35`) | `1.10` | Watches, industrial metal, espresso, luxury goods |
| 4 | **Cobalt Cleanroom** | `#070D1A` | `#D7ECFF` (`2.30`) | `#56D8FF` (`1.10`) | `1.06` | Robotics, medical tech, optics, semiconductors |
| 5 | **Museum Chiaroscuro** | `#09090B` | `#F5EFE6` (`2.60` tight key) | `#D8F86B` (`0.65`) | `1.02` | Sculptural art, collectibles, fashion busts |

---

## 4. Binary `.bake` Cache Contract (`M3DB` v1) & Runtime Binding

For rigid static products (never skinned rigs), bake offline once—either locally via Motion3D's zero-upload browser companion ([`https://motion3d.dev/tools/glb-viewer-and-compressor/`](https://motion3d.dev/tools/glb-viewer-and-compressor/)) or via the MIT **`PrecomputedRadiosity`**, **`SelfShadowVisibilityMasks`**, and **`ContactOcclusion`** modules from `three-advanced-techniques`—to ship a lightweight `model.bake` binary cache (`~30–180 KB`) alongside `hero-opt.glb` and shade dynamic lights + rotating turntables at **60fps (`~1.4ms` CPU)**.

| Byte Offset | Type | Field | Meaning |
|---|---|---|---|
| `0..3` | `char[4]` | `magic` | ASCII `"M3DB"` |
| `4..7` | `uint32` | `version` | Format version (`1`) |
| `8..11` | `uint32` | `vertexCount` | Total rigid-mesh vertices |
| `12..13` | `uint16` | `bounces` | Multi-bounce radiosity pass count (default `2`) |
| `14..15` | `uint16` | `CONTACT_RES` | Contact occlusion plane edge resolution (default `64` → `64×64` `Uint8` = `4 KB`) |
| `16..` | `Uint8[vertexCount*4]` | `vertexBake` | Per-vertex `[bounceR, bounceG, bounceB, cavityAO]` (`4 bytes/vertex`; a 25k-vertex Grade-A hero weighs `~100 KB` raw / `~42 KB gz`) |
| Tail | `Uint8[CONTACT_RES^2]` | `contactMap` | Baked plinth ambient contact occlusion aligned to `y = 0` XZ footprint |

- **Runtime Attribute Binding (WebGPU TSL & WebGL2 Compatible):** Bind the decoded `.bake` vertex buffer as vertex attribute **`aStudioBake`** (or `color` attribute multiplier) feeding **only the indirect/ambient light path** (`builtinAOContext` on WebGPU TSL, or ambient/hemisphere modulation on WebGL2) so direct key specular highlights stay sharp and never turn muddy grey.
- **Performance Benchmark:** A 25k-vertex Grade-A hero carries `~100 KB` raw (`~42 KB gz`) vertex bake + `4 KB` contact map and evaluates at `~1.4ms` CPU / `0 ms` runtime raytracing cost.
