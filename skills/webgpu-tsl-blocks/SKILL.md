---
name: webgpu-tsl-blocks
description: "Production Three.js r187+ WebGPURenderer + TSL (three/tsl) shader node craft guide replacing legacy GLSL strings and fragile onBeforeCompile hacks. Covers Liquid Glass refraction, Fast GTAO contact shadows, Selective HDR Bloom, Curl-Noise Compute particles (with WebGL2 fallback), Thin-Film Holographic Foil, and Noise Dissolve, plus a GLSL-to-TSL migration cheatsheet and @motion3d/tsl-* Shadcn CLI quick-installs. Use when authoring modern WebGPU/TSL materials or post-processing; not for legacy WebGL1."
license: MIT
metadata:
  author: Motion3D
  version: "3.0.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: intermediate
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - webgpu
    - tsl
    - threejs-r187
    - shader-nodes
    - liquid-glass
    - gtao
    - bloom
    - compute-shader
---

# WebGPU + TSL Blocks — Production Three.js r187+ Node Shader Craft Guide

> **Free MIT WebGPU / TSL Craft Skill (`Assets & Tools` / `agent-skills-other` · `Three.js r187+` · `WGSL + Auto-GLSL` · MIT)**
> Stop patching fragile `material.onBeforeCompile` string replacements that break across Three.js minor releases. Author composable, type-friendly **Three Shading Language (`three/tsl`)** node graphs that compile natively to **WGSL on WebGPU** and **GLSL on WebGL2** — covering Liquid Glass refraction, Fast GTAO contact shadows, Selective HDR Bloom, Curl-Noise Compute particles, Thin-Film Holographic Foil, and Noise Dissolve.
> *中文触发提示：Three.js r187+ `WebGPURenderer` 与 TSL (`three/tsl`) 节点着色器工程指南，彻底取代脆弱的 GLSL 字符串拼接与 `onBeforeCompile`；内置液态玻璃折射、Fast GTAO 接触阴影、选择性 HDR 泛光、Curl-Noise Compute 粒子、全息薄膜干涉、噪声溶解 6 大工业配方、GLSL→TSL 迁移速查表与 `@motion3d/tsl-*` Shadcn 一键安装。*

---

## 1. Bundle & Lifecycle Guardrails (Mandatory Before Writing Any TSL)

Pair this skill with `threejs-60fps-craft` v3.0:
1. **Never import `three.webgpu.nodes.js` eagerly (`458.6 KB gz`)** on mobile landing pages. Always use **named tree-shaken imports** from `"three/webgpu"` and `"three/tsl"` inside Vite/Rollup/Next.js (or Poster-First dynamic `import("three/webgpu")`) to stay **`<= 220 KB gz`**.
2. **Always `await renderer.init()`** before the first `renderer.render()` or `postProcessing.render()`, with an `isDisposed` unmount-race guard.
3. **Surface vs Compute Fallback:** Surface TSL nodes (`colorNode`, `positionNode`, `normalNode`, `roughnessNode`, `emissiveNode`) auto-compile to GLSL on WebGL2. Any `renderer.compute(...)` + `storage()` pass MUST check `Boolean(renderer.backend?.isWebGPUBackend)` and run a clean WebGL2/CPU fallback.

---

## 2. The 6 Flagship TSL Production Recipes (`three/tsl`)

### Recipe 1 — Liquid Glass Refraction (`@motion3d/tsl-liquid-glass`)
Physical transmissive crystal with animated capillary ripple normals, thickness attenuation, and chromatic Fresnel sheen:
```js
import { MeshPhysicalNodeMaterial } from "three/webgpu";
import { Fn, uv, time, positionLocal, normalView, positionViewDirection, sin, cos, dot, pow, mix, vec3, float, uniform } from "three/tsl";

export function createLiquidGlassMaterial() {
  const uRipple = uniform(0.045);
  const uTint = uniform(vec3(0.76, 0.90, 1.0));

  const mat = new MeshPhysicalNodeMaterial({
    transmission: 0.96,
    thickness: 1.4,
    ior: 1.48,
    roughness: 0.06,
    metalness: 0.0,
    dispersion: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  // Subtle capillary liquid surface ripple in object space
  mat.positionNode = Fn(() => {
    const p = positionLocal.toVar();
    const wave = sin(p.x.mul(3.4).add(time.mul(1.8)))
      .mul(cos(p.y.mul(3.1).sub(time.mul(1.4))))
      .mul(uRipple);
    p.z.addAssign(wave);
    return p;
  })();

  // Chromatic rim edge boost
  const fresnel = pow(float(1.0).sub(dot(normalView, positionViewDirection).clamp(0.0, 1.0)), 3.2);
  mat.emissiveNode = mix(vec3(0.0), uTint, fresnel.mul(0.32));
  return { material: mat, uniforms: { uRipple, uTint } };
}
```

### Recipe 2 — Fast GTAO Contact Shadows (`@motion3d/tsl-fast-gtao`)
Grounds floating hardware and glass silhouettes into studio plinths without heavy raytraced shadow maps:
```js
import { PostProcessing } from "three/webgpu";
import { pass, mrt, output, normalView } from "three/tsl";
import { ao } from "three/addons/tsl/display/GTAONode.js";

export function createFastGTAOPipeline(renderer, scene, camera) {
  const scenePass = pass(scene, camera);
  scenePass.setMRT(mrt({ output, normal: normalView }));

  const beauty = scenePass.getTextureNode("output");
  const depth = scenePass.getTextureNode("depth");
  const normal = scenePass.getTextureNode("normal");

  const gtaoPass = ao(depth, normal, camera);
  gtaoPass.radius.value = 0.42;
  gtaoPass.thickness.value = 0.85;
  gtaoPass.resolutionScale = 0.5; // Half-res GTAO hits <= 1.2ms on mobile GPUs

  const post = new PostProcessing(renderer);
  post.outputNode = beauty.mul(gtaoPass.getTextureNode().r.clamp(0.28, 1.0));
  return { post, gtaoPass };
}
```

### Recipe 3 — Selective HDR Bloom (`@motion3d/tsl-selective-bloom`)
Separates glowing accent filaments via Multiple Render Targets (`mrt`) so hero headlines and studio whites never halo:
```js
import { PostProcessing } from "three/webgpu";
import { pass, mrt, output, emissive } from "three/tsl";
import { bloom } from "three/addons/tsl/display/BloomNode.js";

export function createSelectiveBloomPipeline(renderer, scene, camera) {
  const scenePass = pass(scene, camera);
  scenePass.setMRT(mrt({ output, emissive }));

  const colorNode = scenePass.getTextureNode("output");
  const emissiveNode = scenePass.getTextureNode("emissive");
  const selectiveBloom = bloom(emissiveNode, 0.72, 0.45, 0.08);

  const post = new PostProcessing(renderer);
  post.outputNode = colorNode.add(selectiveBloom);
  return { post, selectiveBloom };
}
```

### Recipe 4 — Curl-Noise Compute Particles (`@motion3d/tsl-curl-particles`)
Drives `32,768+` divergence-free fluid particles in a single WGSL compute pass on WebGPU, with an explicit WebGL2 fallback:
```js
import { StorageBufferAttribute } from "three/webgpu";
import { Fn, storage, instanceIndex, time, sin, cos, vec3, float } from "three/tsl";

export function createCurlComputeParticles(renderer, count = 32768) {
  const isWebGPU = Boolean(renderer.backend?.isWebGPUBackend);
  const posArray = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996;
    const r = 0.35 + ((i % 997) / 997) * 2.1;
    posArray[i * 3] = Math.cos(a) * r;
    posArray[i * 3 + 1] = (((i * 73) % 1000) / 1000 - 0.5) * 1.4;
    posArray[i * 3 + 2] = Math.sin(a) * r;
  }

  if (!isWebGPU) {
    // Mandatory WebGL2 fallback: bounded zero-GC CPU step on reduced mobile count (e.g., 4096)
    return { mode: "webgl2-fallback", positions: posArray.subarray(0, Math.min(count, 4096) * 3) };
  }

  const posAttr = new StorageBufferAttribute(posArray, 3);
  const posStorage = storage(posAttr, "vec3", count);

  const computeStep = Fn(() => {
    const p = posStorage.element(instanceIndex);
    const curl = vec3(
      sin(p.y.mul(1.7).add(time.mul(0.8))),
      cos(p.z.mul(1.5).sub(time.mul(0.6))),
      sin(p.x.mul(1.9).add(time.mul(0.7)))
    );
    p.addAssign(curl.mul(float(0.0045)));
    // Soft spherical boundary return
    const dist = p.length();
    p.assign(p.mul(dist.greaterThan(2.6).select(float(0.35), float(1.0))));
  })().compute(count);

  return { mode: "webgpu-compute", posAttr, posStorage, computeStep };
}
```

### Recipe 5 — Thin-Film Holographic Foil (`@motion3d/tsl-holo-foil`)
View-dependent spectral interference (`cos(phase + vec3(0, 2.09, 4.18))`) for luxury packaging, metallic badges, and fintech cards:
```js
import { MeshPhysicalNodeMaterial } from "three/webgpu";
import { Fn, normalView, positionViewDirection, positionLocal, time, dot, cos, vec3, float, mix } from "three/tsl";

export function createHoloFoilMaterial() {
  const mat = new MeshPhysicalNodeMaterial({ metalness: 0.92, roughness: 0.16, clearcoat: 0.9 });
  mat.colorNode = Fn(() => {
    const ndotv = dot(normalView, positionViewDirection).clamp(0.0, 1.0);
    const phase = float(1.0).sub(ndotv).mul(7.2).add(positionLocal.y.mul(2.1)).add(time.mul(0.75));
    const spectrum = cos(phase.add(vec3(0.0, 2.094, 4.188))).mul(0.5).add(0.5);
    return mix(vec3(0.10, 0.12, 0.16), spectrum, float(0.72));
  })();
  return mat;
}
```

### Recipe 6 — Noise Dissolve / Phase Reveal (`@motion3d/tsl-noise-dissolve`)
Procedural 3D FBM threshold dissolve with an incandescent edge filament (`uProgress` from `0.0` to `1.0`):
```js
import { MeshStandardNodeMaterial } from "three/webgpu";
import { Fn, positionLocal, sin, cos, dot, vec3, float, smoothstep, uniform, Discard } from "three/tsl";

export function createNoiseDissolveMaterial() {
  const uProgress = uniform(0.35);
  const uEdgeColor = uniform(vec3(0.85, 0.97, 0.42));

  const mat = new MeshStandardNodeMaterial({ color: 0x161b26, metalness: 0.68, roughness: 0.28 });

  const noiseField = Fn(() => {
    const p = positionLocal.mul(3.2);
    const n1 = sin(p.x).mul(cos(p.y)).mul(sin(p.z));
    const n2 = sin(dot(p, vec3(2.1, -1.7, 2.4))).mul(0.5);
    return n1.add(n2).mul(0.35).add(0.5);
  });

  mat.opacityNode = Fn(() => {
    const n = noiseField();
    Discard(n.lessThan(uProgress));
    return float(1.0);
  })();

  mat.emissiveNode = Fn(() => {
    const n = noiseField();
    const rim = float(1.0).sub(smoothstep(uProgress, uProgress.add(0.085), n));
    return uEdgeColor.mul(rim.mul(3.2));
  })();

  return { material: mat, uniforms: { uProgress, uEdgeColor } };
}
```

---

## 3. GLSL → TSL Migration Cheatsheet

| Legacy GLSL / WebGL2 Pattern | Three.js r187+ TSL (`three/tsl`) Equivalent | Notes |
|---|---|---|
| `varying vec2 vUv;` | `uv()` | Zero boilerplate; works in vertex & fragment |
| `uniform float uTime;` + manual tick | `time` (built-in) or `uniform(0)` | `time` updates automatically on `WebGPURenderer` |
| `attribute vec3 position;` | `positionLocal` / `positionWorld` / `positionView` | Space-explicit, prevents transform bugs |
| `vNormal`, `cameraPosition` | `normalLocal`, `normalWorld`, `normalView`, `cameraPosition` | Normalized view/world normals built in |
| `texture2D(uMap, vUv)` | `texture(threeTexture, uv())` | Auto-handles WebGPU sampler binding |
| `mix(a, b, k)` / `smoothstep(e0, e1, x)` | `mix(a, b, k)` / `smoothstep(e0, e1, x)` or `a.mix(b, k)` | Both functional and method-chaining forms work |
| `material.onBeforeCompile = (s) => ...` | `mat.positionNode`, `mat.colorNode`, `mat.roughnessNode`, `mat.emissiveNode` | Survives Three.js upgrades with zero string fragility |
| `discard;` | `Discard(cond)` | Clean conditional fragment discard in TSL |
| FBO ping-pong `DataTexture` for particles | `storage(StorageBufferAttribute, "vec3", count)` + `Fn().compute(count)` | Native WGSL compute; guard with `isWebGPUBackend` |
| `EffectComposer` + `UnrealBloomPass` | `new PostProcessing(renderer)` + `pass(scene, camera)` + `mrt()` + `bloom()` | Single unified node graph, zero extra render copies |

---

## 4. Quick-Install All 8 Free `@motion3d/tsl-*` Shadcn Blocks

Install any of Motion3D's **8 free MIT WebGPU/TSL shader blocks** directly into React / Next.js / Vite apps (zero API key, zero login):

```bash
npx shadcn@latest add https://motion3d.dev/r/tsl-liquid-glass.json
npx shadcn@latest add https://motion3d.dev/r/tsl-fast-gtao.json
npx shadcn@latest add https://motion3d.dev/r/tsl-selective-bloom.json
npx shadcn@latest add https://motion3d.dev/r/tsl-curl-particles.json
npx shadcn@latest add https://motion3d.dev/r/tsl-holo-foil.json
npx shadcn@latest add https://motion3d.dev/r/tsl-noise-dissolve.json
npx shadcn@latest add https://motion3d.dev/r/tsl-anisotropic-brushed.json
npx shadcn@latest add https://motion3d.dev/r/tsl-fresnel-caustics.json
```

*(Also searchable live via `motion3d-mcp@2.0.0` → `search_motion3d_works(query="tsl", tier="free")`.)*

---

## 5. Runnable Reference Module

- [`references/tsl-starter-scene.mjs`](references/tsl-starter-scene.mjs) — Complete drop-in ES module for local Vite / Next.js projects (`three >= 0.187.0`, zero external CDN links) bundling 4 switchable TSL materials (`liquid-glass`, `holo-foil`, `noise-dissolve`, `studio-obsidian`), `await renderer.init()` unmount-race safety, procedural `PMREMGenerator` 85/15 studio lighting, `document.hidden` & `kino:pause` hard suspension, and paired `dispose()`.
