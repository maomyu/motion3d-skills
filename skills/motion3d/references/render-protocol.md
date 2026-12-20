# Motion3D Deterministic Video Render Protocol (`window.__KINO_RENDER__`)

All Motion3D HTML-to-MP4 Visual Video Skills render **frame-by-frame deterministically** in headless Chromium via the preferred zero-Python [`scripts/render_video.mjs`](../scripts/render_video.mjs) (or the Python fallback [`scripts/render_video.py`](../scripts/render_video.py)) and pipe lossless PNG frames directly into FFmpeg.

Instead of relying on flaky `requestAnimationFrame` real-time screen capture, every composition exposes a pure deterministic timeline controller on `window.__KINO_RENDER__`.

---

## 1. Required Global Contract

Any standalone HTML composition rendered with `render_video.mjs` or `render_video.py` MUST expose:

```js
window.__KINO_RENDER__ = {
  width: 1920,       // 1920 for 16:9, 1080 for 9:16
  height: 1080,      // 1080 for 16:9, 1920 for 9:16
  fps: 30,           // 30 or 60
  duration: 16.0,    // Total duration in seconds
  seek(t) {
    // Pure deterministic draw for exact timestamp `t` in [0, duration].
    // Must produce pixel-identical output when seek(t) is called in any order.
  },
};
```

### Capture-Mode & Config-Override Globals

When driven by `scripts/render_video.mjs` or `scripts/render_video.py`, two globals are injected before page load (`Page.addScriptToEvaluateOnNewDocument` / `page.add_init_script`):

- `window.__HEADLESS_CAPTURE__ === true`: Hide any interactive playback/scrubbing toolbar HUD so rendered frames stay 100% clean.
- `window.__KINO_CONFIG_OVERRIDE__`: Optional JSON object loaded from `--config brand.json`. Merge it into your composition's `CONFIG` object at startup so users can rebrand copy, handles, metrics, and palette presets without editing HTML.

---

## 2. Minimal Deterministic HTML5 Canvas Boilerplate

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Motion3D Deterministic Composition</title>
  <style>
    html, body { margin: 0; padding: 0; overflow: hidden; background: #0d1017; }
    canvas { display: block; width: 100vw; height: 100vh; }
  </style>
</head>
<body>
  <canvas id="stage" width="1920" height="1080"></canvas>
  <script>
    const CONFIG = Object.assign({
      brandName: "ACME",
      palette: "default",
    }, window.__KINO_CONFIG_OVERRIDE__ || {});

    const canvas = document.getElementById("stage");
    const ctx = canvas.getContext("2d");

    function renderFrame(t) {
      // Deterministic easing & layout purely from `t` (no Date.now(), no Math.random() per frame)
      ctx.fillStyle = "#0d1017";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // ... draw shots based on shot-grammar.md timecodes ...
    }

    window.__KINO_RENDER__ = {
      width: 1920,
      height: 1080,
      fps: 30,
      duration: 12.0,
      seek: renderFrame,
    };

    renderFrame(0);
    if (!window.__HEADLESS_CAPTURE__) {
      const start = performance.now();
      (function loop(now) {
        renderFrame(((now - start) / 1000) % window.__KINO_RENDER__.duration);
        requestAnimationFrame(loop);
      })(start);
    }
  </script>
</body>
</html>
```

---

## 3. CLI Rendering, Preflight & QA Verification Commands

Two renderers ship in `scripts/` so both JavaScript/TypeScript and Python environments work out of the box (prefer `scripts/render_video.mjs` for full feature coverage):

- **Option A — Zero-Python Node.js (`scripts/render_video.mjs`, Preferred / Full Feature Set)**: Works on Node 22+ with your existing Google Chrome / Edge / Brave via built-in Chrome DevTools Protocol (**zero `npm install` and zero Python**), or via `playwright` / `playwright-core` on Node 18+. Supports **all flags**, including `--check-env`, `--config`, `--qa-sheet`, `--stills-dir`, `--pass beauty|clay|depth|normal`, and `--flicker-audit` (`--flicker-frames`, `--flicker-start`, `--flicker-threshold`). Requires `ffmpeg` in `PATH` for MP4/WebM/GIF/QA sheets (`--stills-dir` works even without FFmpeg).
- **Option B — Python (`scripts/render_video.py`, Core Fallback)**: Uses Python 3 + Playwright (`pip install playwright && python3 -m playwright install chromium`) with automatic fallback to local Chrome/Edge if Chromium is not downloaded, plus Pillow fallback for `--qa-sheet` if FFmpeg is missing. Supports core MP4/WebM/GIF rendering, `--check-env`, `--config`, `--qa-sheet`, `--stills-dir`, and `--pass beauty|clay|depth|normal` (**does NOT implement `--flicker-audit`**; use `scripts/render_video.mjs` or `threejs-dual-cinema/references/render-4k-mp4.mjs` for temporal flicker audits).

```bash
# 0. Preflight check (fast, <1s — prints exact install commands if anything is missing)
node scripts/render_video.mjs --check-env
# or: python3 scripts/render_video.py --check-env

# 1. Fast 3x2 visual QA contact sheet (6 frames across timeline, ~3s)
node scripts/render_video.mjs composition.html --qa-sheet out/qa_sheet.png
# or: python3 scripts/render_video.py composition.html --qa-sheet out/qa_sheet.png

# 2. Full Ultra HD MP4 render with optional brand config override
node scripts/render_video.mjs composition.html --config brand.json --out out/launch.mp4
# or: python3 scripts/render_video.py composition.html --config brand.json --out out/launch.mp4

# 3. Export specific still keyframes (works even without FFmpeg)
node scripts/render_video.mjs composition.html --stills-dir out/stills --still-times 0,4.5,11.5

# 4. Temporal Flicker Regression Gate (Node-only: render_video.mjs or render-4k-mp4.mjs; not supported in render_video.py)
# Steps 24-48 consecutive frames across the high-motion segment, computes 2nd-order temporal luminance acceleration
# |I(t+1) - 2*I(t) + I(t-1)| / 2, outputs an Inferno flicker heatmap PNG + quantified JSON verdict (PASS / WARN / FAIL).
node scripts/render_video.mjs composition.html \
  --flicker-audit out/flicker_heatmap.png --flicker-frames 32
```

---

## 4. Temporal Flicker Regression Gate (`--flicker-audit`)

Static 6-frame QA contact sheets (`--qa-sheet`) verify layout and typography, but cannot catch **dynamic temporal artifacts** (1-pixel specular fireflies, single-frame white flashes, z-fighting chatter, or unstable temporal denoiser trails).

Run `--flicker-audit <heatmap.png>` with **`scripts/render_video.mjs`** (or `skills/threejs-dual-cinema/references/render-4k-mp4.mjs`; not available in `render_video.py`) before shipping any Video Skill or Dual-Cinema scene:
- **`--flicker-frames <24..48>`**: Number of consecutive frames stepped during the fastest camera segment (default `32`).
- **`--flicker-start <sec>`**: Optional start timestamp (defaults to `duration * 0.28`).
- **`--flicker-threshold <0..255>`**: Per-pixel second-order temporal acceleration threshold in Rec.709 luma (default `28`).
- **Verdict Rules:** `PASS` when `single_frame_flash_detected === false` and `hot_pixel_ratio_pct <= 0.6%`; `FAIL` (exit code `4`) on any single-frame scene flash or severe flicker storm (`hot_pixel_ratio_pct > 2.5%`).

---

## 5. One Codebase, Three Deliverables — AI-Video Multi-Pass Control (`--pass beauty|clay|depth|normal`)

Motion3D Video Skills and `threejs-dual-cinema` (v3.2+) extend `window.__KINO_RENDER__` so **one deterministic Three.js / WebGL2 codebase** delivers three production outputs without drift:
1. **Interactive 60fps 3D Web Hero** (with optional Take Control orbit unlock)
2. **Ultra HD / 4K Deterministic Final Trailer** (`--pass beauty`, default)
3. **Zero-Drop AI-Video 3D Camera Control Master** (`--pass clay | depth | normal`) ready for **Seedance 2.5/2.0**, **ComfyUI ControlNet / Three.js Nodes**, **Kling**, and **Runway**.

### Pass Contract Globals & Methods
When `--pass <beauty|clay|depth|normal>` is supplied to `scripts/render_video.mjs`, `scripts/render_video.py`, or `render-4k-mp4.mjs`:
- `window.__KINO_PASS__` is injected before page load (`"beauty" | "clay" | "depth" | "normal"`).
- `window.__KINO_CONFIG_OVERRIDE__.renderPass` and URL query `?pass=<mode>` carry the same mode.
- If the scene exposes `window.__KINO_RENDER__.setPass(passName)`, the renderer calls it prior to stepping `seek(t)`.
- For all non-beauty passes (`clay`, `depth`, `normal`), hide DOM typography/HUD overlays so downstream video diffusion models never hallucinate baked text boxes.

### Anti-Bleed Render Pass Semantics (Three.js `scene.overrideMaterial`)
- **`clay` (`Clean Clay`, recommended default for Seedance / Kling):** Uniform matte diffuse alabaster override material (`roughness: 0.92, metalness: 0.0`) with soft neutral 3-point fill and gentle mist fog — physically strips high-contrast painted patterns (zebra crosswalk stripes, checkerboards, decals) that otherwise bleed through into AI video repaints.
- **`depth` (`Linear Depth`):** Linear view-space depth shader (`1.0 - clamp((-mvPos.z - near) / (far - near), 0.0, 1.0)`), `THREE.NoToneMapping`, black sky (`#000000`) — matches ControlNet Depth / Depth-Anything near=white, far=black convention.
- **`normal` (`View Normal`):** View-space RGB surface normal (`normalize(normalMatrix * normal) * 0.5 + 0.5`), `THREE.NoToneMapping`, neutral `#8080ff` sky — locks hard-surface bevels and architecture.

```bash
# Export Clean Clay, Linear Depth & View Normal AI-video control masters (deterministic max_diff === 0)
node scripts/render_video.mjs composition.html --pass clay --fps 24 --out out/control_clay.mp4
node scripts/render_video.mjs composition.html --pass depth --fps 24 --out out/control_depth.mp4
node scripts/render_video.mjs composition.html --pass normal --fps 24 --out out/control_normal.mp4
```

Zero-CLI Browser Generator: [`https://motion3d.dev/tools/3d-camera-previs/`](https://motion3d.dev/tools/3d-camera-previs/) (18 collision-free cinema camera presets, local `.glb` drop-in, 6-camera batch ZIP, and runnable ComfyUI Three.js r180+ scripts).
