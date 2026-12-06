---
name: threejs-60fps-craft
description: Enforce production 60fps Three.js and WebGL2 craft rules: DPR <= 2 clamp, visibilitychange + kino:pause hard cancelAnimationFrame stop, zero GC allocations in rAF loops, ACESFilmicToneMapping with 85/15 cool-warm lighting balance, spring physics damping curves, and offline local bundling with zero external CDNs. Use when writing, refactoring, or auditing interactive 3D web scenes; not for static server-side CRUD APIs.
license: MIT
metadata:
  author: Motion3D
  version: "2.0.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: intermediate
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - threejs
    - webgl2
    - 60fps
    - performance
    - lighting
    - spring-physics
---

# Three.js 60fps Craft — Field-Tested WebGL2 Performance, Lighting & Motion Contract

> **Free MIT 3D Engineering Skill (`Assets & Tools` / `agent-skills-other` · `60fps` · MIT)**
> Encodes Motion3D's battle-tested production WebGL2 & Three.js engineering rules directly into your AI coding workflow: deterministic 60fps frame budgets, zero-allocation hot loops, hard `cancelAnimationFrame` background suspension, `ACESFilmicToneMapping` + 85/15 cool-warm studio lighting, spring damping physics, and 100% offline vendored bundling.
> *中文触发提示：Three.js / WebGL2 60fps 性能铁律与影棚打光工艺（DPR<=2、后台彻底停泵、热循环零 GC、ACES 色调映射 + 85/15 冷暖打光、弹簧阻尼物理、零外链本地打包）。*

---

## 1. Non-Negotiable Core Laws (Never Compromise Visual Fidelity)

1. **Behavior & Fidelity First:** Optimize *implementation*, never delete features, halve particle visual density without authorization, or replace 3D shaders with static placeholders.
2. **Quantified Production Budgets:**
   - **Mobile LCP:** `<= 2.5s` (simulated 4G)
   - **Real Interaction INP:** `<= 200ms` (pointer/click/scroll end-to-end)
   - **Initial JS (gzip):** `<= 200KB` (vendored & minified ESM; pure Canvas2D/CSS pages must NEVER import `three.module.js`)
   - **GPU Frame Time:** `<= 8ms` desktop / `<= 12ms` mobile (`60fps = 16.67ms` hard ceiling)
   - **Regression Gate:** `0` console errors, `0` failed network requests, `0` blank canvases across desktop `1440×900` and mobile `390×844`.

---

## 2. The 7 Mandatory Runtime Engineering Rules

Every Three.js or WebGL2 file written or audited under this skill MUST implement all 7 rules:

### Rule 1 — Clamp DPR to `<= 2`
Retina `3x` mobile screens push `2.25×` more fragments than `2x` with zero perceptible sharpness gain:
```js
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
```

### Rule 2 — Hard `cancelAnimationFrame` Stop on Background / Pause
Never leave an idle `if (playing) render(); requestAnimationFrame(loop);` spinning in hidden tabs or offscreen preview iframes. Always cancel the handle and reset `lastNow = performance.now()` on resume so `dt` never spikes:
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
Pre-allocate all scratch math objects (`THREE.Vector3`, `THREE.Matrix4`, `THREE.Quaternion`, `THREE.Color`, `THREE.Euler`, `Float32Array`) **outside** `tick()`. Cap every dynamic array (particles, ripples, trails) with a fixed ring-buffer size:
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

### Rule 5 — `ACESFilmicToneMapping` + 85/15 Cool-Warm Lighting Balance
Avoid washed-out raw sRGB lights or flat neon glare. Configure physically coherent filmic tone mapping and the **85% cool/neutral key+fill vs 15% warm rim/accent** color temperature contrast (full recipes in [`references/motion-curves-and-lighting.md`](references/motion-curves-and-lighting.md)):
```js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
```

### Rule 6 — Framerate-Independent Damping & Tactile Spring Physics
Never write `x += (target - x) * 0.08` without accounting for `dt` (a 120Hz high-refresh display runs 2× faster than 60Hz!). Use exponential decay or semi-implicit Euler springs:
```js
// Exact framerate-independent smoothing (lambda ~ 6..12)
const alpha = 1 - Math.exp(-lambda * dt);
current += (target - current) * alpha;
```

### Rule 7 — Offline Local Bundling & Full Unmount Disposal
- **Zero External CDNs:** NEVER import from `unpkg.com`, `cdn.jsdelivr.net`, or `cdnjs.cloudflare.com`. Bundle Three.js/GSAP locally (e.g., `node_modules` or vendored local ESM) and generate textures/environments procedurally via offscreen Canvas or `PMREMGenerator` so scenes boot offline with `0` network errors.
- **Mobile Scroll Hygiene:** Only initialize smooth-scroll wrappers (`Lenis`) on `(pointer: fine) and (hover: hover)` desktop viewports; never use `backdrop-filter` on rapidly scrolling mobile cards.
- **Paired Cleanup:** On unmount/navigation, cancel `rAF`, disconnect `ResizeObserver`, remove every window/document listener, dispose every `BufferGeometry`, `Material`, `Texture`, `RenderTarget`, and call `renderer.dispose()`.

---

## 3. Reference Files

- [`references/perf-checklist.md`](references/perf-checklist.md) — 28-point production performance & memory audit table + high-precision WebP texture encoding command (`cwebp -q 95 -alpha_q 100 -m 6 -sharp_yuv`) + before/after refactor patterns.
- [`references/motion-curves-and-lighting.md`](references/motion-curves-and-lighting.md) — Complete `ACESFilmicToneMapping` + 85/15 cool-warm 3-point rig code, offline procedural `PMREMGenerator` studio room, critically/under-damped spring integrator, and camera orbit inertia math.

---

## 4. Pre-Ship Verification Checklist

- [ ] `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))` verified.
- [ ] Switching tabs or firing `window.dispatchEvent(new CustomEvent('kino:pause', { detail: { paused: true } }))` drops active `rAF` callbacks to `0/sec`.
- [ ] Chrome Performance trace shows zero sawtooth GC spikes in `tick()`.
- [ ] Zero external CDN URLs (`grep -E "unpkg|jsdelivr|cdnjs"` returns 0 matches).
- [ ] All geometries, materials, textures, listeners, and `ResizeObserver` instances are cleanly disposed on unmount.
- [ ] `prefers-reduced-motion: reduce` respected without breaking layout or interactive controls.
