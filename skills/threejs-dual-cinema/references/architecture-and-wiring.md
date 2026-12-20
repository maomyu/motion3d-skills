# Dual Cinema Architecture, Shot Grammar & WebGPU / `animejs@5` Wiring

Complete wiring patterns and templates migrated from `threejs-dual-cinema/SKILL.md` for on-demand loading.

---

## 1. Core Architecture Contract (`seek(t)` + Take Control State Machine)

Every Dual Cinema scene exposes two modes driven by one pure render entry `renderAtTime(t, cameraOverride)`:

1. **Director Mode (Default & Headless Capture):**
   - Camera position, target, focal distance (`uFocusDist`), aperture (`uAperture`), lighting elevation, and typography tracks are pure functions of `t` (`0 <= t <= duration`).
   - Calling `window.__KINO_RENDER__.seek(t)` cancels autonomous playback, locks Director Mode, sets `t`, updates DOM titles synchronously, draws 1 GPU frame, and flushes WebGL/WebGPU (`gl.finish()` or awaited `onSubmittedWorkDone()`).
   - **Determinism Gate (`max_diff === 0`):** Zero `Date.now()`, `performance.now()`, `Math.random()`, or un-reset stateful spring integrators inside `seek(t)`. Seeking `t = 4.2 → t = 9.8 → t = 4.2` MUST output identical RGBA pixels.
2. **Interactive "Take Control" Mode (Web Hero Unlock):**
   - Hidden automatically when `window.__HEADLESS_CAPTURE__ === true` so MP4 frames stay cinema-clean.
   - Clicking **"Take Control"** (or dragging the canvas) smoothly hands off camera yaw/pitch/zoom and focus distance from the current director keyframe into a framerate-independent damped orbit controller (`alpha = 1 - Math.exp(-8 * dt)`).
   - Clicking **"Return to Director Cut"** blends cleanly back into the beat-synced showcase loop.

---

## 2. Canonical 4-Beat Editorial Shot Grammar (`12.0s` @ `60fps`)

| Beat | Timecode | Camera & Optical Craft | Typography Layer |
|---|---|---|---|
| **Shot 1 — Macro Precision** | `0.00s – 2.80s` | Tight low-angle macro dolly across brushed anodized bevels; shallow DoF (`aperture = 0.032`) racking focus onto specular rim | Subtle top-left monospace kicker + hairline counter (`01 / OPTICS`) |
| **Shot 2 — Volumetric Reveal** | `2.80s – 6.00s` | Beat-synced whip-cut to wide hero 3/4 orbit; volumetric overhead softbox cone sweeps across silhouette (`85/15` cool-warm) | Bold editorial Display H1 via GPU `translate3d + opacity` |
| **Shot 3 — Rack-Focus Spec Orbit** | `6.00s – 9.20s` | Smooth crane arc (`+42°` azimuth); focus racks from foreground orbital glass ring to inner core | 3 tabular-nums telemetry callouts in safe margin |
| **Shot 4 — Hero Lockup & Handoff** | `9.20s – 12.00s` | Slow pull-back centering the 3D monolith with breathing room for brand mark and live CTA | Centered title lockup + URL plate (live hero CTA outside capture) |

---

## 3. Rebranding via `--config brand.json`

```json
{
  "brand": "AETHER OPTICS",
  "kicker": "SERIES IV · MONOLITH ENGINE",
  "headline": "Sculpted in Real-Time Light.",
  "subline": "One deterministic 3D codebase — 4K 60fps launch cinema and live interactive hero.",
  "url": "motion3d.dev",
  "accentHex": "#d8f86b",
  "specs": [
    { "label": "FRAME RATE", "value": "60.0 FPS" },
    { "label": "DETERMINISM", "value": "MAX_DIFF 0" },
    { "label": "PIPELINE", "value": "WEBGPU / GL2" }
  ]
}
```

---

## 4. Wiring Into a Three.js `WebGPURenderer` / Vite Project

```js
import { WebGPURenderer, ACESFilmicToneMapping } from "three/webgpu";

export async function bindDualCinema({ canvas, scene, camera, applyDirectorShot, duration = 12.0, fps = 60 }) {
  const renderer = new WebGPURenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  await renderer.init();

  let interactive = false;

  async function seek(t) {
    interactive = false;
    applyDirectorShot(Math.max(0, Math.min(duration, t)), camera, scene);
    renderer.render(scene, camera);
    if (renderer.backend?.device?.queue?.onSubmittedWorkDone) {
      await renderer.backend.device.queue.onSubmittedWorkDone();
    }
  }

  window.__KINO_RENDER__ = { width: 1920, height: 1080, fps, duration, seek };
  return {
    renderer,
    setInteractive(next) { interactive = Boolean(next); },
    isInteractive() { return interactive; },
  };
}
```

---

## 5. Optional Pure-MIT `animejs@5` (`animejs/adapters/three`) External Deterministic Clock

> **License Compliance Guardrail:** Use **ONLY** pure MIT `animejs` (`^5.0.1`) and `animejs/adapters/three`. **NEVER** install, bundle, or reference `@animatorkit/editor` (commercial non-MIT license).

```js
import { createTimeline, stagger, engine } from "animejs";
import { getInstances, commitChanges } from "animejs/adapters/three";

export function createDeterministicAnimeRig({ heroMesh, instancedMesh, uGlowNode, durationSec = 12.0 }) {
  engine.useDefaultMainLoop = false;

  const tl = createTimeline({ autoplay: false, defaults: { ease: "outExpo" } })
    .add(heroMesh, { y: [-0.35, 0.2], rotateY: [0, 90], duration: durationSec * 1000 }, 0)
    .add(getInstances(instancedMesh), { y: [0, 1.4], scale: [0.4, 1.15], delay: stagger(24), duration: 3600 }, 200)
    .add(uGlowNode, { value: [0, 1], duration: 2400 }, 1800);

  return {
    applyAt(tSec) {
      const ms = Math.max(0, Math.min(durationSec * 1000, tSec * 1000));
      tl.seek(ms);
      engine.update(ms);
      commitChanges(instancedMesh);
    },
    dispose() {
      tl.revert();
    },
  };
}
```

---

## 6. Zero-CLI Browser Companions

- **4K Cinema Recorder (`/tools/4k-cinema-recorder/`):** Deterministic `seek(t)` with **4×/8× sub-frame true motion blur**, defaulting to **Universal CFR H.264 MP4** (`+faststart`, optional WebM VP9 fallback) + File System Access API disk streaming *(keep browser tab in foreground to avoid 20× background timer throttling)*.
- **3D Camera Pre-vis Generator (`/tools/3d-camera-previs/`):** Drop any local `.glb` or choose 4 anti-bleed graybox scenes, 18 collision-free cinema moves, Clean Clay / Linear Depth / View Normal / Spatial Grid passes, and export `24fps` MP4/WebM or runnable **ComfyUI Three.js r180+** camera scripts.
