---
name: threejs-dual-cinema
description: "One Codebase, Dual Delivery: author ONE deterministic Three.js / WebGPU / WebGL2 scene implementing window.__KINO_RENDER__.seek(t) (max_diff === 0) that renders zero-cost 4K/1080p 60fps launch trailers via Playwright + FFmpeg (volumetric lighting, DoF rack focus, beat-synced cuts, crisp HTML typography with zero AI video warping) AND unlocks via 'Take Control' into an interactive 60fps 3D hero website. Use when shipping both a product launch film and an interactive 3D landing hero from one brief or reference image; not for raw camera footage editing."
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
    - dual-cinema
    - deterministic-video
    - 4k-60fps
    - threejs
    - webgpu
    - interactive-hero
    - playwright-ffmpeg
---

# Three.js Dual Cinema — One Codebase, Dual Delivery (4K 60fps MP4 + Interactive 3D Hero)

> **Free MIT Dual-Delivery Pipeline Skill (`Assets & Tools` / `agent-skills-other` · `4K 60fps + 60fps Web` · MIT)**
> Stop maintaining separate After Effects projects, hallucinating AI video generators, and static landing pages. From **1 reference image or product brief**, author **one deterministic 3D scene** implementing `window.__KINO_RENDER__.seek(t)` (`max_diff === 0`) that outputs BOTH a **$0 4K/1080p 60fps trailer MP4** (volumetric light shafts, depth-of-field rack focus, beat-synced camera cuts, pixel-crisp HTML/WebGL typography with **zero AI video warping**) AND a live **"Take Control"** interactive 60fps 3D website hero.
> *中文触发提示：一套 3D 代码双端交付——同一套确定性 Three.js / WebGPU / WebGL2 场景（`window.__KINO_RENDER__.seek(t)`，`max_diff === 0`），既能用 Playwright + FFmpeg 零成本直出 4K / 1080p 60fps 电影级宣传片（体积光、景深焦点切换、卡点剪辑、零 AI 畸变文字），又能点击「Take Control」无缝解锁为 60fps 交互式 3D 官网首屏。*

---

## 1. Why Dual Cinema Beats Generative Video & Separate AE Pipelines

| Failure Mode in Traditional Launch Workflows | Dual Cinema Solution (`One Codebase`) |
|---|---|
| AI video warps logos, UI text, and industrial silhouettes | Product geometry is real 3D math/GLB + crisp DOM/WebGL typography (`0%` hallucination) |
| Paid cloud renders & AE templates break when copy changes | Change `brand.json`, re-run `render-4k-mp4.mjs` in `< 90s` at **`$0`** |
| Launch trailer looks different from the real website | The website hero *is* the live 3D cinema engine — clicking **"Take Control"** hands the camera straight to the visitor |
| Real-time screen capture drops frames on 4K 60fps | Deterministic `seek(t)` renders frame `i / fps` synchronously with **`max_diff === 0`** pixel repeatability |

---

## 2. Core Architecture Contract (`seek(t)` + Take Control State Machine)

Every Dual Cinema scene exposes **two modes** driven by a single render function `renderAtTime(t, cameraOverride)`:

1. **Director Mode (Default & Headless Capture):**
   - Camera position, target, focal distance (`uFocusDist`), aperture (`uAperture`), volumetric light elevation, and typography tracks are pure functions of `t` (`0 <= t <= duration`).
   - Calling `window.__KINO_RENDER__.seek(t)` cancels autonomous playback, locks Director Mode, sets `t`, updates all DOM titles synchronously, draws 1 GPU frame, and flushes WebGL/WebGPU (`gl.finish()` or awaited GPU queue submit).
   - **Determinism Gate (`max_diff === 0`):** Zero `Date.now()`, `performance.now()`, `Math.random()`, or un-reset stateful spring integrators inside `seek(t)`. Seeking `t = 4.2` → `t = 9.8` → `t = 4.2` MUST output identical RGBA pixels.
2. **Interactive "Take Control" Mode (Web Hero Unlock):**
   - Hidden automatically when `window.__HEADLESS_CAPTURE__ === true` (so MP4 frames stay 100% cinema-clean).
   - When a visitor clicks **"Take Control"** (or drags directly on the canvas), the scene smoothly hands off camera yaw/pitch/zoom and focus distance from the current director keyframe into a framerate-independent damped orbit controller (`alpha = 1 - Math.exp(-8 * dt)`).
   - Clicking **"Return to Director Cut"** blends smoothly back into the beat-synced showcase loop.

---

## 3. Canonical 4-Beat Editorial Shot Grammar (`12.0s` @ `60fps`)

| Beat | Timecode | Camera & Optical Craft | Typography Layer (Zero Warping) |
|---|---|---|---|
| **Shot 1 — Macro Precision** | `0.00s – 2.80s` | Tight low-angle macro dolly across brushed anodized bevels; shallow DoF (`aperture = 0.032`) racking focus onto the specular rim | Subtle top-left monospace kicker + hairline counter (`01 / OPTICS`) |
| **Shot 2 — Volumetric Reveal** | `2.80s – 6.00s` | Beat-synced whip-cut to wide hero 3/4 orbit; volumetric overhead softbox light cone sweeps across silhouette (`85/15` cool-warm) | Bold editorial Display H1 reveal via GPU `translate3d + opacity` |
| **Shot 3 — Rack-Focus Spec Orbit** | `6.00s – 9.20s` | Smooth crane arc (`+42°` azimuth); focus racks smoothly from foreground orbital glass ring to inner glowing core | 3 tabular-nums engineering telemetry callouts sliding into safe margin |
| **Shot 4 — Hero Lockup & Handoff** | `9.20s – 12.00s` | Majestic slow pull-back centering the 3D monolith; balanced breathing room for brand mark and interactive CTA | Centered title lockup + URL plate (becomes live hero CTA outside capture) |

---

## 4. Fastest Execution Path (100% Offline Starter + 4K Renderer)

### Step A — Preview & Interact Immediately (Zero CDN, Zero Build)
Serve [`references/dual-cinema-starter.html`](references/dual-cinema-starter.html) over HTTP (e.g., `npm run dev` → `/dual-cinema/` or `npx serve skills/threejs-dual-cinema/references/`):
- Watch the 4-beat volumetric cinema timeline play automatically at 60fps.
- Click **"Take Control"** to orbit, zoom, and rack-focus the live 3D monolith with your pointer/wheel.
- Toggle **"Director Cut"** to jump cleanly back to beat-synced cinema playback.

### Step B — Verify Determinism (`max_diff === 0`) & Render 4K / 1080p 60fps MP4
Use [`references/render-4k-mp4.mjs`](references/render-4k-mp4.mjs) (supports Playwright OR zero-dependency Node 22+ Chrome CDP + FFmpeg):

```bash
# 0. Check local Playwright / Chrome + FFmpeg readiness
node skills/threejs-dual-cinema/references/render-4k-mp4.mjs --check-env

# 1. Verify frame-exact seek(t) repeatability (must report max_diff === 0)
node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
  skills/threejs-dual-cinema/references/dual-cinema-starter.html \
  --verify-determinism

# 2. Fast 3x2 visual QA contact sheet (~4 seconds)
node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
  skills/threejs-dual-cinema/references/dual-cinema-starter.html \
  --qa-sheet out/dual-cinema-qa.png

# 3. Export 1080p 60fps or native 4K (3840x2160) 60fps H.264 master MP4 ($0)
node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
  skills/threejs-dual-cinema/references/dual-cinema-starter.html \
  --4k --fps 60 --out out/launch-4k-60fps.mp4
```

### Step C — Rebrand Without Touching Shader Math
Pass `--config brand.json` to override copy, telemetry specs, and palette tokens cleanly:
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

## 5. Wiring Into a Three.js `WebGPURenderer` / Vite Project

When using `three` (`r187+`) in a local Vite / Next.js repo instead of the standalone zero-dep WebGL2 starter, wrap your `WebGPURenderer` with the exact same `window.__KINO_RENDER__` adapter:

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
    // Ensure GPU command buffer completes before headless screenshot capture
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

## 6. Reference Files

- [`references/dual-cinema-starter.html`](references/dual-cinema-starter.html) — Complete 100% offline WebGL2 volumetric + DoF + 4-beat Dual Cinema starter with deterministic `window.__KINO_RENDER__.seek(t)` (`max_diff === 0`), crisp HTML editorial typography, and live **"Take Control"** interactive orbit unlock.
- [`references/render-4k-mp4.mjs`](references/render-4k-mp4.mjs) — Standalone Playwright / Node 22+ Chrome CDP + FFmpeg renderer supporting `--4k`, `--1080p`, `--fps 60`, `--qa-sheet`, `--verify-determinism`, and `--config brand.json`.

---

## 7. Pre-Ship Verification Checklist

- [ ] `--verify-determinism` confirms `max_diff === 0` across non-sequential `seek(t)` calls.
- [ ] `window.__HEADLESS_CAPTURE__ === true` hides all interactive UI buttons ("Take Control", timeline scrubber) so rendered MP4 frames are clean.
- [ ] Clicking **"Take Control"** smoothly hands over orbit + zoom + rack-focus with `DPR <= 2`, passive pointer listeners, and `1 - Math.exp(-lambda * dt)` damping.
- [ ] `document.hidden` and `kino:pause` hard-cancel `requestAnimationFrame` (`0` callbacks/sec).
- [ ] Zero external CDN URLs (`unpkg`, `jsdelivr`, `cdnjs`, `esm.sh`) anywhere in the starter or renderer.
