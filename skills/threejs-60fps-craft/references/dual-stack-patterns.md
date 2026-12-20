# Three.js Dual-Stack Production Patterns (WebGL2 & WebGPU/TSL · v3.2)

Complete reference implementations migrated from `threejs-60fps-craft/SKILL.md` so the core skill stays concise while preserving every production-verified snippet.

---

## 1. WebGL2 Core Runtime Patterns (7 Rules)

### Rule 1 — Clamp DPR `<= 2`
```js
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
```

### Rule 2 — Hard `cancelAnimationFrame` Stop on Background / Pause
```js
let rafId = 0;
let paused = false;
let lastNow = performance.now();

function startLoop() {
  if (rafId || paused || document.hidden) return;
  lastNow = performance.now();
  rafId = requestAnimationFrame(tick);
}

function stopLoop() {
  if (!rafId) return;
  cancelAnimationFrame(rafId);
  rafId = 0;
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopLoop();
  else startLoop();
});

window.addEventListener("kino:pause", (ev) => {
  paused = Boolean(ev?.detail?.paused ?? true);
  if (paused) stopLoop();
  else startLoop();
});
```

### Rule 3 — Zero Per-Frame GC Allocations & Bounded Pools
```js
// Module/init scope — allocated ONCE
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _mat = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);

function updateInstanced(mesh, count, t) {
  for (let i = 0; i < count; i++) {
    _vA.set(offsets[i * 3], Math.sin(t + i * 0.2) * 0.25, offsets[i * 3 + 2]);
    _quat.setFromAxisAngle(_vB.set(0, 1, 0), t * 0.4 + i);
    _mat.compose(_vA, _quat, _scale);
    mesh.setMatrixAt(i, _mat);
  }
  mesh.instanceMatrix.needsUpdate = true;
}
```

### Rule 4 — Zero Layout Thrashing & GPU-Only DOM Overlays
- Cache `getBoundingClientRect()` / `innerWidth` / `innerHeight` inside `ResizeObserver` or `resize` — NEVER read layout geometry inside `requestAnimationFrame`.
- Animate HUD overlays strictly with `transform: translate3d(...) / scaleX(...)` and `opacity`; never mutate `style.left`, `style.top`, `style.width`, or `style.height` inside `rAF`.
- Dirty-check `textContent` / `setAttribute` / `style.filter` before writing; remove `filter: none` when blur `< 0.2px`.
- Mark every non-canceling `scroll`, `wheel`, `touchstart`, `touchmove`, and `pointermove` listener `{ passive: true }`.
- Pre-construct `new AudioContext()` in suspended state during setup and only call async `ctx.resume()` on first user gesture (avoids ~300ms hardware-thread INP freeze).

### Rule 5 — `ACESFilmicToneMapping` + 85/15 Cool-Warm Lighting
```js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
```

### Rule 6 — Framerate-Independent Damping
```js
// Exact framerate-independent smoothing (lambda ~ 6..12)
const alpha = 1 - Math.exp(-lambda * dt);
current += (target - current) * alpha;
```

### Rule 7 — Offline Local Bundling & Clean Unmount
- Zero external CDNs (`unpkg`, `jsdelivr`, `cdnjs`, `esm.sh`).
- Enable smooth-scroll wrappers (`Lenis`) strictly on `(pointer: fine) and (hover: hover)` desktop viewports; ban `backdrop-filter` on scrolling mobile cards.
- Cancel `rAF`, disconnect `ResizeObserver`, remove listeners, dispose all geometries/materials/textures/render targets, and call `renderer.dispose()`.

---

## 2. Anti-CG Optical Baseline (4 Lightweight Production Patterns · New in v3.2)

### 2.1 Grounded Contact AO (`MultiplyBlending` + `toneMapped: false`)
Always pair `THREE.MultiplyBlending` contact-shadow planes with `toneMapped: false` so `ACESFilmicToneMapping` never lifts dark contact seams into washed-out gray:
```js
const contactMat = new THREE.MeshBasicMaterial({
  map: radialContactAoTexture,
  transparent: true,
  blending: THREE.MultiplyBlending,
  depthWrite: false,
  toneMapped: false, // MANDATORY: prevents ACESFilmic gray washout
});
```

### 2.2 `< 4 KB` Procedural Micro-Imperfection Maps
Synthesize 256×256 procedural Canvas normal and roughness maps once at boot (grain, weave, stone pores, brushed metal hairlines) so grazing specular highlights break naturally instead of reflecting like sterile plastic.

### 2.3 Custom Shader Color-Pipeline Parity
Every custom `THREE.ShaderMaterial` fragment shader MUST end with Three.js's canonical tone-mapping and color-space chunks so it matches PBR meshes bit-for-bit:
```glsl
#include <tonemapping_fragment>
#include <colorspace_fragment>
```

### 2.4 Zero Runtime `.castShadow` Flipping + Event-Driven Shadows
Use ONE primary directional light as the sole shadow caster (avoid runtime `SpotLight` shadow branches) and NEVER toggle `mesh.castShadow` or `light.castShadow` at runtime (triggers costly WebGL shader recompiles). For static or keyframe-driven scenes, set `renderer.shadowMap.autoUpdate = false` and set `renderer.shadowMap.needsUpdate = true` only when lighting or cutaway geometry actually changes.

---

## 3. WebGPU + TSL Payload Discipline & Lifecycle

### Measured r187+ Payload Table (`<= 220 KB gz` Budget)
| Entrypoint / Bundle | Measured Gzip Size | Allowed on Mobile Hero? | Mandate |
|---|---:|---|---|
| `three.module.js` (WebGL2 core) | **`126.4 KB gz`** | Yes | Baseline for pure WebGL2 / shader heroes (`<= 200 KB gz` total) |
| `three.webgpu.js` (WebGPU + WebGL2 fallback core) | **`258.5 KB gz`** | **Only via tree-shaking or Poster-First dynamic `import()`** | Exceeds `220 KB gz` if shipped eagerly un-treeshaken |
| `three.webgpu.js` + `three.tsl.js` (un-treeshaken) | **`464.8 KB gz`** | **NEVER eagerly on mobile landing pages** | Causes `+1.2s–2.1s` LCP regression on throttled 4G |

### Poster-First Dynamic `import("three/webgpu")`
```js
async function mountHeroStage(container, posterEl) {
  const [{ WebGPURenderer, Scene, PerspectiveCamera, ACESFilmicToneMapping }, tsl] =
    await Promise.all([import("three/webgpu"), import("three/tsl")]);
  const renderer = new WebGPURenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  await renderer.init();
  container.appendChild(renderer.domElement);
  posterEl?.classList.add("is-hydrated");
  return { renderer, tsl };
}
```

### Async `await renderer.init()` + Unmount Race Guard & Hard Suspension
```js
let disposed = false;
let initialized = false;
let paused = false;
let rafId = 0;
let lastNow = performance.now();

const renderer = new WebGPURenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(width, height, false);

function stopPump() {
  renderer.setAnimationLoop(null);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

function startPump() {
  if (!initialized || disposed || paused || document.hidden) return;
  lastNow = performance.now();
  renderer.setAnimationLoop((now) => {
    if (disposed || paused || document.hidden) {
      stopPump();
      return;
    }
    const dt = Math.min(0.05, Math.max(0, (now - lastNow) * 0.001));
    lastNow = now;
    stepScene(dt);
    renderer.render(scene, camera);
  });
}

(async () => {
  await renderer.init();
  if (disposed) {
    renderer.dispose();
    return;
  }
  initialized = true;
  startPump();
})();
```

### Automatic WebGPU → WebGL2 Fallback Matrix
| Capability | WebGPU (`WGSL`) | WebGL2 Fallback (`GLSL`) | Requirement |
|---|---|---|---|
| **Surface TSL Nodes** (`colorNode`, `positionNode`, `roughnessNode`, `normalNode`, `emissiveNode`) | Native WGSL | Auto-compiled to GLSL | Verify zero uniform/sampler overflows |
| **PostProcessing** (`pass`, `mrt`, `bloom`, `ao`) | Native WGSL RTs | Auto-compiled half-float/float RT | Guard HDR RT capability on older mobile GPUs |
| **Compute Shaders** (`renderer.compute(...)`, `storage()`) | Native `@compute` | **NOT supported in WebGL2** | Branch on `Boolean(renderer.backend?.isWebGPUBackend)` with WebGL2/CPU fallback |

```js
const isWebGPU = Boolean(renderer.backend && renderer.backend.isWebGPUBackend);
if (isWebGPU) {
  renderer.compute(computeUpdateNode);
} else {
  stepFallbackInstancedBuffer(dt);
}
```

### `GPUTierDetector` 4-Tier Hardware Boot + `compileAsync()` Veil
```js
import { GPUTierDetector } from "./gpu-tier-detector.js";

export async function bootStudioWithTier(canvas, posterEl, buildStudio) {
  const detector = new GPUTierDetector(["fallback", "weak", "mobile", "desktop"], {
    caps: { fallback: "fallback", weak: "weak", mobile: "mobile", desktop: "desktop" },
  });
  const detected = await detector.detect();
  const forceWebGL = detected.deviceClass === "fallback" || detected.deviceClass === "weak";

  const { WebGPURenderer, ACESFilmicToneMapping } = await import("three/webgpu");
  const renderer = new WebGPURenderer({
    canvas,
    antialias: detected.deviceClass === "desktop",
    powerPreference: "high-performance",
    ...(forceWebGL ? { forceWebGL: true } : {}),
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, detected.mobile ? 1.5 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  await renderer.init();

  let finalTier = detected.deviceClass;
  if (renderer.backend?.isWebGPUBackend && renderer.backend?.device) {
    const timed = await detector.benchmark(renderer);
    finalTier = detector.tiers[Math.min(detected.level, timed.level)];
  }

  const studio = buildStudio(renderer, finalTier);
  if (typeof renderer.compileAsync === "function") {
    await renderer.compileAsync(studio.scene, studio.camera);
  }
  posterEl?.classList.add("is-hydrated");
  return { renderer, studio, tier: finalTier, isWebGPU: Boolean(renderer.backend?.isWebGPUBackend) };
}
```
