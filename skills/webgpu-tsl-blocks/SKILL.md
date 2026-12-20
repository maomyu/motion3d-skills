---
name: webgpu-tsl-blocks
description: "Production Three.js r187+ WebGPURenderer + TSL (three/tsl) studio shader & physics node guide (v3.1) covering 14 free MIT @motion3d/tsl-* Shadcn blocks across two strict execution zones: 0-Compute Fragment-Safe (Liquid Glass, XeGTAO via builtinAOContext, 8-Pass Bloom, Newton SSR, 0.5x TAAU, Holographic Foil, Noise Dissolve, Volumetric Godrays, Ripple Refraction) and Compute/Storage WebGPU-Exclusive with mandatory WebGL2 fallbacks (Softbox Shadow, Tile Motion Blur, Curl Fluid, Strand Physics, Mesh Reaction-Diffusion)."
license: MIT
metadata:
  author: Motion3D
  version: "3.1.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: intermediate
  tier: free
  page_url: "https://motion3d.dev/tech/webgpu-tsl/"
  tags:
    - webgpu
    - tsl
    - threejs-r187
    - shader-nodes
    - xegtao
    - softbox-shadow
    - newton-ssr
    - taau
    - motion-blur
    - strand-physics
    - reaction-diffusion
    - bloom
    - compute-shader
---

# WebGPU + TSL Studio Blocks (v3.1)

> **Outcome:** Compose studio-grade Three.js `r187+` `WebGPURenderer` + `three/tsl` lighting, post-processing, and GPU physics modules with zero plastic WebGL artifacts, zero `material.onBeforeCompile` string patches, and guaranteed WebGL2 fallback parity.
> **Out of Scope:** Legacy `WebGLRenderer`-only GLSL hacks or unguarded Compute-only demos that render blank on Safari/Firefox.

---

## 1. Execution Zones (Strict Architectural Boundary)

Pair this skill with [`../threejs-60fps-craft/SKILL.md`](../threejs-60fps-craft/SKILL.md) v3.2:

| Execution Zone | 14 Free MIT Blocks | WebGPU (`WGSL`) | WebGL2 Fallback (`GLSL`) | Hard Rules |
|---|---|---|---|---|
| **Zone A — 0-Compute Fragment-Safe** | `tsl-liquid-glass-card`, `tsl-fast-gtao-stage` (**XeGTAO**), `tsl-chromatic-bloom-hero` (**8-Pass Bloom**), `tsl-newton-ssr`, `tsl-taau-upscaler`, `tsl-holographic-foil`, `tsl-noise-dissolve`, `tsl-volumetric-godrays`, `tsl-ripple-refraction` | Native WGSL | Auto-compiled via `WebGPURenderer({ forceWebGL: true })` (`0` warnings) | `GPUTierDetector` 4-tier boot, `await renderer.init()`, `await compileAsync()`, Poster-First veil, initial JS `<= 220 KB gz` |
| **Zone B — Compute / Storage Exclusive** | `tsl-softbox-shadow` (`RectAreaLightShadow`), `tsl-motion-blur` (32×32 Tile Compute), `tsl-curl-fluid-compute`, `tsl-strand-physics` (`NoodleSimulation`), `tsl-reaction-diffusion` (`ReactionDiffusionSimulation2D`) | Native WGSL `@compute` + `StorageBufferAttribute` | **MANDATORY** `Boolean(renderer.backend?.isWebGPUBackend)` branch to visual-parity WebGL2 fallback | NEVER dispatch `renderer.compute()` unguarded; ALWAYS `await compileAsync()` behind Poster-First veil |

---

## 2. Non-Negotiable TSL Engineering Rules

1. **Highlight-Safe AO Only:** Never multiply beauty color by raw GTAO (`beauty.mul(gtao)` muddies direct metallic highlights). Feed `XeGTAONode` into `scenePass.contextNode = builtinAOContext(occlusion.getMaterialAONode())`.
2. **Bandwidth-Smart Post Stack:** Prefer 8-Pass `BloomNode` fed by `mrt({ output, emissive })` (`~33%` less bandwidth than 12-pass Unreal Bloom) and `0.5×` `TAAUNode` on mobile tier.
3. **Payload & Lifecycle Guard:** Never import `three.webgpu.js` + `three.tsl.js` (`464.8 KB gz`) eagerly un-treeshaken on mobile landing pages. Use named tree-shaken imports or Poster-First dynamic `import()`, guard unmount race conditions after `await renderer.init()`, and test once with `forceWebGL: true`.
4. **License Hygiene:** Optional timeline wiring uses pure MIT `animejs@^5.0.1` (`animejs/adapters/three`) ONLY — never commercial `@animatorkit/editor`. Keep `THIRD_PARTY_NOTICE.txt` intact.

---

## 3. One-Command Shadcn Install (All 14 Free MIT Blocks)

All 14 blocks install directly from `https://motion3d.dev/r/registry.json` (zero API key, zero login):

```bash
# Zone A — 0-Compute Fragment-Safe
npx shadcn@latest add https://motion3d.dev/r/tsl-liquid-glass-card.json
npx shadcn@latest add https://motion3d.dev/r/tsl-fast-gtao-stage.json          # XeGTAO + builtinAOContext
npx shadcn@latest add https://motion3d.dev/r/tsl-chromatic-bloom-hero.json     # 8-Pass BloomNode
npx shadcn@latest add https://motion3d.dev/r/tsl-newton-ssr.json               # 2026 Newton-method SSR
npx shadcn@latest add https://motion3d.dev/r/tsl-taau-upscaler.json            # 0.5x Temporal Upscaling
npx shadcn@latest add https://motion3d.dev/r/tsl-holographic-foil.json
npx shadcn@latest add https://motion3d.dev/r/tsl-noise-dissolve.json
npx shadcn@latest add https://motion3d.dev/r/tsl-volumetric-godrays.json
npx shadcn@latest add https://motion3d.dev/r/tsl-ripple-refraction.json

# Zone B — Compute / Storage (Mandatory isWebGPUBackend Guard + WebGL2 Fallback)
npx shadcn@latest add https://motion3d.dev/r/tsl-softbox-shadow.json           # RectAreaLightShadow
npx shadcn@latest add https://motion3d.dev/r/tsl-motion-blur.json              # Tile Depth-Aware Motion Blur
npx shadcn@latest add https://motion3d.dev/r/tsl-curl-fluid-compute.json
npx shadcn@latest add https://motion3d.dev/r/tsl-strand-physics.json           # NoodleSimulation
npx shadcn@latest add https://motion3d.dev/r/tsl-reaction-diffusion.json       # 3D Mesh Gray-Scott
```

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/tsl-recipes.md`](references/tsl-recipes.md) | Full copy-ready recipes for XeGTAO, 8-Pass Bloom, `RectAreaLightShadow`, Newton SSR, 0.5× TAAU, Motion Blur, Strand Physics, Reaction-Diffusion, and optional `animejs@5` clock |
| [`references/tsl-starter-scene.mjs`](references/tsl-starter-scene.mjs) | Local offline Three.js `r187+` starter with `GPUTierDetector` auto-tiering, `compileAsync()` veil, and clean `dispose()` |
| [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) | Full MIT attribution notices (`three-advanced-techniques`, `three`, `three-mesh-bvh`) |
