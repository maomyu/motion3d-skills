---
name: threejs-60fps-craft
description: "Enforce 60fps Three.js, WebGL2 & WebGPU/TSL craft rules (v3.2): 4 lightweight Anti-CG optical defaults (toneMapped:false Multiply contact AO, <4KB procedural micro-imperfection maps, 3-layer spatial depth + ACESFilmic/colorspace_fragment, zero runtime .castShadow flipping), GPUTierDetector 4-tier scaling, DPR <= 2, hard rAF pause, <= 200KB/220KB gz budget, compileAsync veil, and mandatory 180-degree rear + 390px mobile visual gates."
license: MIT
metadata:
  author: Motion3D
  version: "3.2.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: intermediate
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - threejs
    - webgl2
    - webgpu
    - tsl
    - 60fps
    - performance
    - lighting
    - anti-cg-optics
---

# Three.js 60fps Craft (v3.2)

> **Outcome:** Ship real-time WebGL2 & WebGPU/TSL (`Three.js r187+`) 3D web experiences that look physically grounded—never flat CG plastic—while holding locked **60fps**, **`<= 200 KB gz`** (WebGL2) / **`<= 220 KB gz`** (WebGPU tree-shaken), and **`0` regressions** across desktop `1440×900` and mobile `390×844`.
> **Out of Scope:** Offline path-traced film rendering, raw NLE video editing, or backend API scaffolding.

---

## 1. Non-Negotiable Budgets & Runtime Guardrails

| Metric | Hard Production Ceiling |
|---|---|
| **Initial JS (gzip)** | `<= 200 KB gz` (WebGL2 tree-shaken) / `<= 220 KB gz` (WebGPU+TSL tree-shaken or Poster-First dynamic `import()`; **never** ship eager un-treeshaken `464.8 KB gz`) |
| **Mobile 4G LCP / INP** | `LCP <= 2.5s` · `INP <= 200ms` · GPU frame `<= 8ms` desktop / `<= 12ms` mobile |
| **Pixel Ratio & Pump** | `DPR <= 2` · `0` rAF / `setAnimationLoop` callbacks when `document.hidden` or `kino:pause` fires |
| **Memory & Network** | Zero per-frame heap allocations in `tick()`, zero external CDNs (`unpkg`/`jsdelivr`/`cdnjs`), `0` console/network errors |

### Core Runtime Laws
1. **4-Tier Hardware Scaling (`GPUTierDetector`):** Classify `desktop / mobile / weak / fallback` via adapter signals + `device.queue.onSubmittedWorkDone()` real wall-clock timing — **NEVER** trust `stats-gl` pass timestamp sums on WebGPU.
2. **Async WebGPU Boot & Fallback:** Always `await renderer.init()` (with unmount-race guard) and `await renderer.compileAsync(scene, camera)` behind a Poster-First veil. Surface TSL nodes auto-compile to WebGL2, but every Compute/Storage shader (`renderer.compute()`, `storage()`) MUST branch on `Boolean(renderer.backend?.isWebGPUBackend)` to a clean WebGL2/CPU fallback.
3. **Framerate-Independent Motion & Zero Layout Thrash:** Smooth camera/springs with `1 - Math.exp(-lambda * dt)` (never bare `*= 0.08`). Cache DOM rects in `ResizeObserver`, animate overlays strictly via `transform`/`opacity`, mark scroll/pointer listeners `{ passive: true }`, and dispose all GPU resources on unmount.

---

## 2. Four Lightweight Anti-CG Optical Defaults (v3.2)

Never ship floating-in-black-void subjects or sterile plastic primitives:

1. **Grounded Contact AO (`toneMapped: false`):** Anchor every object onto a physical plinth or floor with soft contact occlusion. Any `THREE.MultiplyBlending` contact-shadow mesh MUST set `toneMapped: false` so `ACESFilmic` exposure never washes seams into muddy gray.
2. **`< 4 KB` Procedural Micro-Imperfection Maps:** Generate lightweight procedural Canvas/TSL normal and roughness maps (wood grain, paper fiber, brushed alloy, stone pores, mesh weave) at boot so grazing highlights break authentically without megabyte downloads.
3. **3-Layer Spatial Depth + Filmic Color Parity:** Frame foreground, midground subject, and atmospheric background falloff under `ACESFilmicToneMapping` + `SRGBColorSpace` (`85/15` cool-warm balance). Every custom `ShaderMaterial` MUST terminate with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>`.
4. **Zero Runtime `.castShadow` Flipping:** Keep ONE directional key light as the sole shadow caster (no runtime `SpotLight` shadow branches) and **never toggle `.castShadow` at runtime** (prevents view-switch shader recompile stalls). Use `shadowMap.autoUpdate = false` with a dirty flag when staging is static or keyframed.

---

## 3. Fast Verification Commands & Visual Gates

Verify zero CDN leaks and bundle gzip discipline directly before handoff:

```bash
# 1. Confirm 0 external CDN imports in your project directory
grep -rnE "unpkg\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|esm\.sh" ./src ./public

# 2. Measure exact tree-shaken gzip payload (must be <= 200 KB WebGL2 / <= 220 KB WebGPU)
gzip -9 -c ./dist/app.min.js | wc -c
```

### Mandatory Pre-Ship Gates (Inspect Directly)
- **180° Rear Elevation Audit:** Capture an unseen rear camera angle proving 360° solid geometry with zero missing back walls or single-sided cardboard facades.
- **`390×844` Mobile Visual Audit:** Confirm `0px` horizontal scroll overflow, `>= 30px` non-overlapping touch controls, and crisp framing at `1440×900` and `390×844`.
- **Pause & WebGL2 Parity Check:** Confirm `kino:pause` / hidden tab drops rAF to `0/sec`, `prefers-reduced-motion` works cleanly, and WebGPU scenes run cleanly with `{ forceWebGL: true }`.

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/dual-stack-patterns.md`](references/dual-stack-patterns.md) | Complete WebGL2 7-rule code snippets, Anti-CG shader snippets, measured r187 payload table, Poster-First dynamic `import()`, `init()`/`compileAsync()` lifecycle, and `GPUTierDetector` boot code |
| [`references/gpu-tier-detector.js`](references/gpu-tier-detector.js) | Zero-dependency MIT WebGPU tier classifier & `onSubmittedWorkDone()` real queue benchmarker |
| [`references/perf-checklist.md`](references/perf-checklist.md) | Full 46-item production performance, WebGPU/TSL, `GPUTierDetector`, and Anti-CG optical audit matrix + `disposeObjectTree()` helper |
| [`references/motion-curves-and-lighting.md`](references/motion-curves-and-lighting.md) | Complete `ACESFilmic` + 85/15 3-point rig, procedural `PMREMGenerator` studio room, and spring/orbit damping math |
| [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) | MIT attribution notice for vendored open-source modules |
