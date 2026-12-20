---
name: ai-glb-to-webgpu
description: "End-to-end pipeline (v3.1) turning bloated 15-40MB AI-generated 3D models (Tripo, Meshy, Hunyuan3D, Rodin) into ~1.0MB 60fps mobile-ready WebGPU/WebGL2 studio hero assets: gltf-transform Meshopt + WebP/KTX2 (1024px) compression CLI, A-D mobile budget table, Y=0 normalization, rigid-body Precomputed Studio Lighting (.bake M3DB v1 radiosity + CONTACT_RES contact map), and 5 studio light-tent presets. Use when shipping AI-generated 3D meshes on web stages; not for sculptural CAD modeling."
license: MIT
metadata:
  author: Motion3D
  version: "3.1.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: beginner
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - ai-3d
    - glb-compression
    - meshopt
    - webp
    - ktx2
    - tripo
    - meshy
    - hunyuan3d
    - rodin
    - webgpu
---

# AI GLB to WebGPU (v3.1)

> **Outcome:** Compress raw `15–40 MB` Tripo / Meshy / Hunyuan3D / Rodin `.glb` exports into **`~1.0 MB` Grade-A 60fps mobile WebGPU/WebGL2 heroes**, normalized cleanly to `Y = 0` and paired with offline **`.bake` (`M3DB` v1)** multi-bounce radiosity + plinth contact occlusion to eliminate the flat "plastic gray model" look at `0 ms` runtime raytracing cost.
> **Out of Scope:** Sculptural CAD modeling, character rigging, or live visitor-side BVH raytracing on mobile page load.

---

## 1. A–D Mobile 60fps GLB Budget Gates

| Grade | GLB Payload | Triangles | Max Texture Edge | Draw Calls | Ship Decision |
|---|---:|---:|---:|---:|---|
| **A (Hero Ideal)** | `<= 1.2 MB` | `<= 35,000` | `<= 1024 px` | `<= 12` | Ship on mobile & desktop heroes (target `~1.0 MB`) |
| **B (Acceptable)** | `<= 2.5 MB` | `<= 65,000` | `<= 1024 px` | `<= 24` | Dedicated product configurators (Poster-First lazy load) |
| **C (Heavy Warning)** | `<= 5.0 MB` | `<= 120,000` | `<= 2048 px` | `<= 48` | Desktop-only warning; decimate & cap textures at `1024 px` |
| **D (Mobile Blocker)** | `> 5.0 MB` | `> 120,000` | `> 2048 px` | `> 48` | **Reject** — MUST compress before commit |

---

## 2. Non-Negotiable Engineering & `.bake` Guardrails

1. **Always Normalize Bounds:** Measure world AABB after `GLTFLoader.loadAsync()`, scale max axis uniformly (e.g., `2.0`), center `X/Z` at `0`, and ground `box.min.y` cleanly onto `y = 0` so AI models never float or clip.
2. **Offline `.bake` (`M3DB` v1) Over Runtime Raytracing:** For **rigid static products** (sneakers, watches, bottles, ceramics, sculptures — never skinned rigs), bake 2-bounce indirect diffuse radiosity + crevice AO + plinth contact occlusion once offline into a `~30–180 KB` `model.bake` binary cache:
   - **16-byte Header:** `0..3` Magic `M3DB`, `4..7` `version` (`uint32` = `1`), `8..11` `vertexCount` (`uint32`), `12..13` `bounces` (`uint16`, default `2`), `14..15` **`CONTACT_RES`** (`uint16`, default `64` → `64×64` `Uint8` = `4 KB` contact occlusion plane).
   - **Vertex Payload:** `Uint8[vertexCount * 4]` (`[bounceR, bounceG, bounceB, cavityAO]`).
   - **Indirect Path Only:** Apply `.bake` strictly to the indirect/ambient lighting channel (`builtinAOContext` on WebGPU TSL, ambient/hemisphere on WebGL2) so direct key specular highlights never turn muddy grey.
3. **Zero External `.hdr` / CDNs:** Drive all 5 studio light-tents via procedural `PMREMGenerator` + `ACESFilmicToneMapping` + `MeshoptDecoder` bundled locally.

---

## 3. One-Command CLI Compression & Instant Browser Audit

```bash
# Default Grade-A pipeline: weld + simplify (0.35) + prune + dedup + 1024px WebP + Meshopt
bash references/optimize-ai-glb.sh ./raw-tripo.glb ./hero-opt.glb

# Ultra-compact KTX2 mobile preset (0.20 simplify, 1024px KTX2 + Meshopt)
TEXTURE_FORMAT=ktx2 SIMPLIFY_RATIO=0.20 MAX_TEX=1024 \
  bash references/optimize-ai-glb.sh ./raw-rodin.glb ./hero-ktx2.glb
```

- **Instant Local Browser Check (100% Offline):** Open [`references/webgpu-glb-hero.html`](references/webgpu-glb-hero.html) over HTTP (`npx serve references/`) to run the binary GLB 2.0 A–D auditor and preview all 5 Studio Light-Tents (browser baker details in [`references/pipeline-and-presets.md`](references/pipeline-and-presets.md)).

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/pipeline-and-presets.md`](references/pipeline-and-presets.md) | Step-by-step `gltf-transform` CLI commands, `normalizeHeroGLB()` + `MeshoptDecoder` loader code, 5 Studio Light-Tent preset hex/intensity table, and exact `M3DB` v1 byte offset layout (`offset 14..15 = CONTACT_RES`) |
| [`references/optimize-ai-glb.sh`](references/optimize-ai-glb.sh) | Production bash script automating Grade-A compression with before/after KB report |
| [`references/webgpu-glb-hero.html`](references/webgpu-glb-hero.html) | 100% offline studio hero + binary GLB 2.0 A–D auditor + 5 Studio Light-Tent presets |
| [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) | MIT notices (`three-advanced-techniques`, `three-mesh-bvh`, `three`) |
