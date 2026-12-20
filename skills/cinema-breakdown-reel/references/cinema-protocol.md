# Cinema Breakdown Reel — Technical Protocol & Reference

## 1. Offline Runtime Dependencies

Verified automatically by `node scripts/render-cinema-breakdown.mjs --check-env`:

- **Node.js `>= 22`** (native `WebSocket` for zero-dependency Chrome CDP) OR **Node.js `>= 18` + `playwright`**
- **Google Chrome / Chromium / Edge** (headless WebGL/ANGLE)
- **`ffmpeg` & `ffprobe`** (`libx264`, `aac`, `ebur128`, `loudnorm`)
- **Python 3** with `numpy`, `Pillow` (`PIL`), and optionally `PyYAML` (`yaml`)

---

## 2. Target Scene Adapter Contract (`window.__KINO_RENDER__`)

Any Three.js (WebGL2 or WebGPU/TSL) scene works out of the box when it exposes:

- `window.__KINO_RENDER__.seek(tSec)` — Deterministic frame render at `tSec ∈ [0, duration]` (`max_diff === 0`), stopping autonomous `requestAnimationFrame`.
- `window.__KINO_RENDER__.setHudVisible(visible)` — Hides/shows interactive page UI (`hud=0` during Acts 1–3, restored at Act 4 Take Control).
- `window.__KINO_RENDER__.setView(viewName)` — Used by the automated `180°` rear-elevation verifier (`rear-audit`).
- `window.__KINO_RENDER__.setTimeOfDay(hour)` *(optional)* — Lighting alignment during interactive handoff.
- `window.__KINO_RENDER__.getStats()` *(optional)* — Telemetry (`view`, `cameraPos`, `drawCalls`) checked by Gate 2 rear audit.
- **Interactive Unlock Requirement:** Launch with `?capture=1&hud=0` (never blocking `onUserInteract()` via `window.__HEADLESS_CAPTURE__ = true`) so `preserveDrawingBuffer` stays active while Act 4 pointer events cleanly unlock 60fps interaction.

---

## 3. Generic Choreography JSON Schema

Any third-party Dual Cinema scene can supply `--choreography <file.json>` (omitting it falls back to a neutral generic 4-act orbit template):

- `canvasSelector` *(optional)*: CSS selector for main WebGL `<canvas>` (defaults to `#scene-canvas` then first `<canvas>`).
- `planCanvasSelector` *(optional)*: CSS selector for 2D plan overlay `<canvas>` (null-safe when omitted).
- `hudFade`: `{ startSec, endSec, baseTopPx, topShiftPx, selectors: [{ selector, slideY, respectHiddenClass, respectVisibleClass }] }`.
- `timeWarp`: Optional piecewise C1 mapping `[{ videoStart, videoEnd, sceneStart, sceneEnd }]` to tighten pacing without modifying source scene code.
- `planMicroPush`: Optional subtle zoom `[{ start, end, scaleFrom, scaleTo }]` on 2D plan frames to eliminate frozen static stretches.
- `plannedHardCutsSec`: Array of intentional hard-cut timestamps (in seconds) excluded from Gate 4's full-reel single-frame flash detector.
- `act4Actions`: Ordered list of generic deterministic interaction actions:
  - `{ "type": "cursorEnter", "start", "end", "fromNorm": [x, y], "toNorm": [x, y] }`
  - `{ "type": "drag", "moveStart"?, "start", "end", "targetSelector"?, "fromNorm", "toNorm", "ripple"?, "rippleTone"?, "hideCursor"? }`
  - `{ "type": "click", "moveStart"?, "clickAt", "selector", "fallbackNorm"?, "setTimeOfDay"?, "rippleTone"? }`
  - `{ "type": "hover", "start", "end", "targetSelector"?, "waypointsNorm": [[x, y], ...] }`
  - `{ "type": "clickPoint", "clickAt", "targetSelector"?, "pointNorm": [x, y], "fallbackSelector"?, "setTimeOfDay"?, "rippleTone"? }`
  - `{ "type": "cursorExit", "start", "end", "toNorm": [x, y] }`
- `audioCues`: `{ draftingSnapSec, sweeps: [{ start, duration, pitch }], duskChimeSec, clicks: [{ time, pitch, amp }] }`.

---

## 4. H.264 VBV & Dynamic Level Encoding Matrix

| Target Resolution | H.264 Profile & Level | CRF | VBV `maxrate` / `bufsize` | GOP (`2s`) | Color & Streaming |
|---|---|---|---|---|---|
| `<= 1920×1080` @ `60fps` | `High@L4.2` | `17` | `15M` / `12M` (`peak_1s <= 22 Mbps`) | `120` (`bf=2`) | `yuv420p`, `bt709×3`, `+faststart` |
| `> 1920×1080` (e.g. `3840×2160` @ `60fps`) | `High@L5.2` | `17` | `42M` / `48M` | `120` (`bf=2`) | `yuv420p`, `bt709×3`, `+faststart` |

---

## 5. Offline Procedural Cinema Audio Cues (`KŌEN Pavilion` Preset)

Mastered via two-pass FFmpeg EBU R128 `loudnorm` to **`-14.0 LUFS`**, **`True Peak <= -1.0 dBTP`**, `48kHz` stereo:

- `2.50s` — Crisp architectural drafting scale snap (2D Plan reveal).
- `4.48s`, `7.18s`, `8.48s`, `9.88s` — Soft left-to-right optical air shimmer aligned to each diagonal pass sweep (`Wireframe→Clay`, `Clay→Depth`, `Depth→Normal`, `Normal→Beauty`).
- `11.45s` — Warm twilight harmonic chime as daylight glides into 19:00 dusk.
- `13.70s`, `14.85s`, `16.00s`, `16.85s` — Restrained tactile micro-clicks synced within `< 20ms` to Act 4 Take Control interactions (`Interior Drag`, `Click 3D`, `Click Plan`, `Click Courtyard → Exterior`).

---

## 6. Five Automated QA Gates (`scripts/verify_cinema_breakdown_qa.py`)

1. **Gate 1 — Codec, VBV Bitrate, GOP, Color, Audio & Render Health:** Verifies `16:9`, `60/1` CFR, duration match, `h264` + `yuv420p` + `bt709×3`, `+faststart`, `avg_bitrate <= 22 Mbps` & `peak_1s_bitrate <= 25 Mbps` (Full HD tier), `max_gop <= 120`, `aac` `48000 Hz` stereo `-14.0 ± 1.2 LUFS` / `TP <= -1.0 dBTP`, luminous frame 0, and `audit_meta.json` `renderConsoleErrors === []`.
2. **Gate 2 — 180° Rear Elevation Audit:** Requires `audit_meta.json`, checks `rear_180_audit.png` health, `consoleErrors === []`, and `stats.view === rearAuditView` (plus `cameraPos[2] < 0` when present).
3. **Gate 3 — 390×844 Mobile Zero-Overflow Audit:** Asserts `scrollWidth <= 390`, `overflowCount === 0`, and `consoleErrors === []`.
4. **Gate 4 — Full-Reel 1,080-Frame Flash/Freeze Scan + Dual 12-Frame Bursts:** Scans every single adjacent frame pair across the entire MP4 (catching any unscheduled `|Δluma| > 22` black/white pop or `>= 6`-frame frozen run), plus decodes two 12-frame high-res bursts (`qa_burst_a_sweep_12f.png` & `qa_burst_b_interact_12f.png`) asserting `11/11` pairs `mean_abs_diff > 0.35`.
5. **Gate 5 — 16-Frame Contact Sheet & Recursive Directory Lint:** Renders `qa_contact_sheet_16f.png` (`16:9 · 60.000 FPS`) and recursively validates all files in `--skill-dir` (real YAML parsing of `SKILL.md` + `agents/openai.yaml`, zero binary artifacts, zero private absolute paths, zero user-facing forbidden phrasing).
