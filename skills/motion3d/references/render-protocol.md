# Motion3D Deterministic Video Render Protocol (`window.__KINO_RENDER__`)

All Motion3D HTML-to-MP4 Visual Video Skills render **frame-by-frame deterministically** in headless Chromium via [`scripts/render_video.py`](../scripts/render_video.py) and pipe lossless PNG frames directly into FFmpeg.

Instead of relying on flaky `requestAnimationFrame` real-time screen capture, every composition exposes a pure deterministic timeline controller on `window.__KINO_RENDER__`.

---

## 1. Required Global Contract

Any standalone HTML composition rendered with `render_video.py` MUST expose:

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

When driven by `scripts/render_video.py`, two globals are injected via `page.add_init_script(...)` before page load:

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

Two identical renderers ship in `scripts/` so both JavaScript/TypeScript and Python environments work out of the box:

- **Option A — Zero-Python Node.js (`scripts/render_video.mjs`)**: Works on Node 22+ with your existing Google Chrome / Edge / Brave via built-in Chrome DevTools Protocol (**zero `npm install` and zero Python**), or via `playwright` / `playwright-core` on Node 18+. Requires `ffmpeg` in `PATH` for MP4/WebM/GIF/QA sheets (`--stills-dir` works even without FFmpeg).
- **Option B — Python (`scripts/render_video.py`)**: Uses Python 3 + Playwright (`pip install playwright && python3 -m playwright install chromium`) with automatic fallback to local Chrome/Edge if Chromium is not downloaded, plus Pillow fallback for `--qa-sheet` if FFmpeg is missing.

```bash
# 0. Preflight check (fast, <1s — prints exact install commands if anything is missing)
node scripts/render_video.mjs --check-env
# or: python3 scripts/render_video.py --check-env

# 1. Fast 3x2 visual QA contact sheet (6 frames across timeline, ~3s)
node scripts/render_video.mjs composition.html --qa-sheet out/qa_sheet.png
# or: python3 scripts/render_video.py composition.html --qa-sheet out/qa_sheet.png

# 2. Full 1080p MP4 render with optional brand config override
node scripts/render_video.mjs composition.html --config brand.json --out out/launch.mp4
# or: python3 scripts/render_video.py composition.html --config brand.json --out out/launch.mp4

# 3. Export specific still keyframes (works even without FFmpeg)
node scripts/render_video.mjs composition.html --stills-dir out/stills --still-times 0,4.5,11.5
```
