# 46-Point Three.js, WebGL2 & WebGPU/TSL Production Performance Checklist (v3.2)

Use this checklist before shipping any interactive 3D webpage, hero section, or browser tool.

---

## 1. Quantitative Acceptance Gates

| Metric | Hard Target | Measurement Method |
|---|---|---|
| Mobile LCP | `<= 2.5s` | Lighthouse Mobile (throttled 4G) |
| Real Interaction INP | `<= 200ms` | Chrome DevTools Performance trace during pointer drag, click, toggle |
| Initial JS Bundle (gzip) | `<= 200KB` (WebGL2) / `<= 220KB` (WebGPU/TSL) | Minified tree-shaken local ESM or Poster-First dynamic `import("three/webgpu")` |
| Hidden-Tab rAF Calls | `0 / sec` | DevTools Performance recording while tab hidden or `kino:pause` dispatched |
| Steady-State Heap Growth | `<= 0.5 MB / min` | 60-second Heap Snapshot delta |
| Console / Network Errors | `0` | Headless Playwright audit at `1440×900` and `390×844` |

---

## 2. Full 46-Item Audit Matrix

### A. Loading & Asset Pipeline (7 Items)
- **A1. High-Precision Texture & Cover Encoding:** Encode photographic/alpha master PNGs with lossless alpha and sharp chroma, never downscaling resolution:
  ```bash
  cwebp -q 95 -alpha_q 100 -m 6 -sharp_yuv input.png -o output.webp
  ```
  Skip conversion if composite `VisPSNR < 38.5 dB`, `AlphaPSNR < 99.0 dB`, or size reduction `< 15%`. Never re-encode existing JPEGs or apply 256-color quantization.
- **A2. Explicit Dimensions & Fetch Priority:** Every `<img>` declares `width`, `height`, and `decoding="async"`. Above-the-fold LCP image uses `fetchpriority="high"` + `<link rel="preload" as="image">`; all below-the-fold images use `loading="lazy"`.
- **A3. Non-Blocking Scripts:** Every non-module `<script>` uses `defer`. Pure CSS/Canvas2D pages never import `three.module.js`.
- **A4. Zero External CDNs:** All Three.js, shaders, fonts, and helper libraries load from local vendored paths (zero `unpkg`, `jsdelivr`, `cdnjs`).
- **A5. Zero Render-Blocking CSS:** Non-critical stylesheets preload asynchronously with `<noscript>` fallback.
- **A6. Non-Blocking Fonts:** Every `@font-face` sets `font-display: swap;`.
- **A7. Immutable Vendor Caching:** Serve vendored libs under versioned paths (e.g., `/_libs/v2/`) with `Cache-Control: public, max-age=31536000, immutable`.

### B. Render Frame & Interaction Hygiene (8 Items)
- **B1. No Main-Thread Long Tasks (> 50ms):** Spread procedural geometry generation across idle slices or keep initialization `< 40ms`.
- **B2. Zero Idle rAF Spinning:** Both `document.hidden` and custom `kino:pause` events MUST call `cancelAnimationFrame(rafId)` and set `rafId = 0`.
- **B3. Windowed Gallery / Multi-Preview Concurrency:** Never mount `> 3` live WebGL iframes/contexts simultaneously on grid pages (desktop LRU concurrency `<= 2`, mobile `<= 1`, static WebP covers elsewhere).
- **B4. Passive Input Listeners:** Add `{ passive: true }` to all `scroll`, `wheel`, `touchstart`, `touchmove`, and `pointermove` listeners that do not call `preventDefault()`.
- **B5. Zero Layout Thrashing in rAF:** Never call `getBoundingClientRect()`, `offsetTop`, `offsetWidth`, or `getComputedStyle()` inside `requestAnimationFrame`.
- **B6. GPU-Composited DOM Motion Only:** Animate overlays strictly via `transform: translate3d(...) / scale(...)` and `opacity`, never `top/left/width/height`.
- **B7. Filter & Shadow Restraint:** Remove `filter: none` when blur drops `< 0.2px`; disable `backdrop-filter` on scrolling mobile cards; cap DPR at `Math.min(devicePixelRatio || 1, 2)`.
- **B8. Lean DOM & Dirty-Checked HUD Writes:** Cache last written HUD string/attribute so unchanged frames perform zero DOM mutations.

### C. Data, Shaders & GPU State (6 Items)
- **C1. Instancing over Individual Meshes:** Use `THREE.InstancedMesh` or merged `BufferGeometry` whenever rendering `> 30` repeating objects to keep draw calls `< 40`.
- **C2. Pre-Compiled Shaders & Material Reuse:** Share materials across identical meshes; compile shader programs once during init, never mid-scroll.
- **C3. Shadow Map Discipline:** Cap directional shadow maps at `1024×1024` (or `2048×2048` max for hero studio shots), tighten frustum bounds (`left/right/top/bottom`), and disable `castShadow` on background particles.
- **C4. Procedural Fallback Over Heavy GLB:** Prefer procedural math geometry + procedural `CanvasTexture` over multi-megabyte external `.glb`/`.hdr` files whenever visual fidelity matches.
- **C5. WebGL Context Loss Handling:** Listen to `webglcontextlost` (`e.preventDefault(); stopLoop();`) and `webglcontextrestored` (re-upload textures/buffers and resume).
- **C6. Pre-Initialized Suspended AudioContext:** Create `new AudioContext()` once at setup (not inside a click handler) and invoke async `ctx.resume()` on first gesture to keep INP `<= 200ms`.

### D. Memory & Long-Session Stability (4 Items)
- **D1. Paired Disposal:** Dispose every `geometry`, `material`, `texture`, `renderTarget`, `pmremGenerator`, and `renderer`, plus `cancelAnimationFrame` and `removeEventListener`.
- **D2. Bounded Collections:** Enforce fixed upper limits on particle pools, ripple rings, and telemetry buffers.
- **D3. Zero Hot-Loop Object Creation:** Zero `new THREE.Vector3()`, `new THREE.Color()`, `new THREE.Matrix4()`, or array `.map()/.filter()` allocations inside `tick()`.
- **D4. Mobile Anti-Flicker:** Never use `content-visibility: auto` on variable-height masonry/card grids; enable smooth-scroll wrappers only on `(pointer: fine) and (hover: hover)`.

### E. Delivery & Verification (3 Items)
- **E1. Compression:** Verify gzip/brotli transfer on bundled `.js`, `.css`, `.json`, and `.svg`.
- **E2. Reduced Motion Support:** Honor `window.matchMedia("(prefers-reduced-motion: reduce)")` by freezing or slowing continuous camera/particle motion to `<= 0.15×`.
- **E3. Dual-Viewport Proof:** Confirm zero overflow and crisp framing at `1440×900` and `390×844` before release.

### F. WebGPU + TSL Dual-Stack Gates (6 Items — v3.1)
- **F1. No Eager `three.webgpu.js` + `three.tsl.js` (`464.8 KB gz`) on Mobile:** Compare measured r187 payloads (`three.module.js` `126.4 KB gz` vs un-treeshaken `three.webgpu.js` + `three.tsl.js` `464.8 KB gz`). Enforce named Vite/Rollup tree-shaking or Poster-First dynamic `import("three/webgpu")` so initial JS stays `<= 220 KB gz`.
- **F2. Awaited `renderer.init()` Guard:** Never invoke `renderer.render()` or `renderer.setAnimationLoop()` prior to `await renderer.init()`. Always check an `isDisposed` flag right after `await renderer.init()` to dispose leaked devices on rapid SPA navigation / React StrictMode unmount.
- **F3. Dual-Stack Hard Pause:** Pause via BOTH `renderer.setAnimationLoop(null)` and `cancelAnimationFrame(rafId)` on `document.hidden === true` and `kino:pause`.
- **F4. Compute Shader WebGL2 Fallback:** Surface TSL nodes auto-compile to GLSL on WebGL2, but WGSL Compute passes (`renderer.compute()`, `storage()`) MUST branch on `Boolean(renderer.backend?.isWebGPUBackend)` and provide a working WebGL2 / CPU-XPBD / `InstancedMesh` fallback.
- **F5. Device Loss Handling:** Attach `renderer.backend?.device?.lost?.then(...)` recovery or graceful poster fallback alongside WebGL2 `webglcontextlost`.
- **F6. Forced-WebGL2 Smoke Test:** Verify every WebGPU/TSL scene once with `new WebGPURenderer({ forceWebGL: true })` to confirm 100% parity on non-WebGPU browsers.

### G. GPUTierDetector & Studio Pipeline Gates (6 Items — v3.1)
- **G1. Static + Queue Wall-Clock Tiering:** Run `GPUTierDetector.detect()` + optional `benchmark()` (`device.queue.onSubmittedWorkDone()` minus empty submit round-trip) to auto-select `desktop / mobile / weak / fallback`. NEVER trust `stats-gl` pass timestamp sums on WebGPU.
- **G2. Explicit Fragment-Safe vs Compute/Storage Split:** Classify every TSL module clearly: 0-Compute nodes (`XeGTAONode`, 8-Pass `BloomNode`, `SSRNode`, `TAAUNode`) run across WebGPU & WebGL2, whereas Compute/Storage nodes (`RectAreaLightShadow`, `MotionBlurNode`, `PrecomputedLighting`, `NoodleSimulation`, `ReactionDiffusionSimulation2D`) MUST check `Boolean(renderer.backend?.isWebGPUBackend)` and branch to a clean WebGL2 fallback.
- **G3. `compileAsync()` Behind Poster-First Veil:** Always `await renderer.compileAsync(scene, camera)` (plus node `compileAsync(renderer)` for `XeGTAO`, `BloomNode`, `RectAreaLightShadow`, `NoodleSimulation`) before revealing the canvas so complex WGSL compilation never flashes white or freezes frames.
- **G4. `builtinAOContext` for Ambient Occlusion:** Feed `XeGTAO` into `scenePass.contextNode = builtinAOContext(occlusion.getMaterialAONode())` so AO ONLY darkens ambient/indirect illumination and NEVER turns direct specular highlights muddy grey.
- **G5. Mobile `0.5×` TAAU Scaling:** On `mobile` tier, render the main scene pass at `resolutionScale = 0.5` and reconstruct via `TAAUNode` + lightweight 8-Pass `BloomNode` instead of dropping to blurry native 0.5× bilinear stretch.
- **G6. MIT Attribution Hygiene:** Keep original MIT copyright headers and `THIRD_PARTY_NOTICE.txt` intact for any vendored `three-advanced-techniques`, `three-mesh-bvh`, or `webm-muxer` modules.

### H. Lightweight Anti-CG Optical & Visual Verification Gates (6 Items — v3.2)
- **H1. Grounded Contact AO (`toneMapped: false`):** Every subject rests solidly on a physical plinth/floor with soft contact AO. Any `THREE.MultiplyBlending` contact-shadow mesh MUST explicitly set `toneMapped: false` so `ACESFilmic` never lifts contact seams into gray smudges.
- **H2. `< 4 KB` Procedural Micro-Imperfection Maps:** Synthesize lightweight procedural normal + roughness maps (wood grain, paper fiber, brushed metal, stone pores, fabric weave) to eliminate flat CG plastic reflections without shipping multi-megabyte textures.
- **H3. 3-Layer Spatial Depth & Custom Shader Color Parity:** Compose foreground, midground subject, and atmospheric background depth under `ACESFilmicToneMapping` + `SRGBColorSpace`; append `#include <tonemapping_fragment>` and `#include <colorspace_fragment>` to every custom `ShaderMaterial`.
- **H4. Zero Runtime `.castShadow` Flipping:** Keep ONE directional key light as the sole shadow caster and never toggle `.castShadow` dynamically during view switches (avoids WebGL shader recompile stalls). Use `shadowMap.autoUpdate = false` + a dirty flag for static/keyframe stages.
- **H5. Mandatory 180° Rear Elevation Audit:** Capture an unseen 180° rear angle to confirm complete 360° solid geometry with zero missing back walls or single-sided cardboard facades.
- **H6. Mandatory `390×844` Mobile Visual Gate:** Verify `0px` horizontal scroll overflow, `>= 30px` non-overlapping touch controls, and crisp framing on a real `390×844` mobile capture.

---

## 3. Clean Unmount Disposal Helper

Drop this helper into any Three.js module and call it inside your `cleanup()` teardown:

```js
export function disposeObjectTree(root) {
  root.traverse((obj) => {
    if (obj.geometry && typeof obj.geometry.dispose === "function") {
      obj.geometry.dispose();
    }
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const mat of mats) {
      for (const val of Object.values(mat)) {
        if (val && typeof val === "object" && typeof val.dispose === "function") {
          val.dispose();
        }
      }
      mat.dispose();
    }
  });
}
```
