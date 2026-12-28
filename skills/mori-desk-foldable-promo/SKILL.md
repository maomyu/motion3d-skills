---
name: mori-desk-foldable-promo
description: Direct and render Mori, a deterministic 30.0s @ 60fps (1,800 frames, 1920x1080 16:9) tactile 3D foldable-device & warm oak desk App launch film in pure offline Three.js r187 WebGL2 with 16-sample RGBA16F GPU linear-light motion blur, 8 studio desk skins, and 108 BPM CC0 brass audio sync. Zero external CDN dependencies; frame-accurate window.__KINO_RENDER__.seek(t) ready.
license: MIT (code & procedural SFX) + CC0-1.0 (Downtown Boogie soundtrack)
metadata:
  author: Motion3D (https://motion3d.dev)
  version: "5.0.0"
  brand: "Mori"
  category: launch-film
  category_zh: 产品发布片
  tier: free
  aspect_ratio: "16:9"
  resolution: "1920x1080"
  fps: 60
  default_duration_s: 30
  total_frames: 1800
  has_audio: true
  bpm: 108
  skins: 8
  tags:
    - launch-demo
    - foldable-3d
    - desk-cut
    - app-promo
    - threejs-webgl2
    - gpu-motion-blur
    - beat-synced-audio
---

# Mori — 3D Foldable Desk App Launch Film (Motion3D v5.0)

> **Mori 实木桌面 3D 折叠屏 App 宣传片** — A 30.0-second, 60fps tactile 3D product launch film staged on a physical warm oak studio desk with a real-time articulating 3D foldable tablet, anodized titanium phone, floating 3D UI cards, 16-sample GPU linear-light optical motion blur, 8 calibrated desk skins, and a 108 BPM CC0 live-brass soundtrack mastered to -14.03 LUFS.

## 1. Verified Production Specifications

| Parameter | Specification |
| :--- | :--- |
| **Skill Slug** | `mori-desk-foldable-promo` |
| **Format & Cadence** | `1920x1080` (16:9) · **`30.000s` @ `60 fps`** (`1,800` exact frames) |
| **3D Engine** | Offline Three.js r187 WebGL2 (`lib/three-webgl2.min.js` + `lib/three.core.js`) + `RGBA16F` GPU linear-light motion blur (`16x / 10x` shutter accumulation, hard-cut clamped) |
| **Studio Skins (8)** | `warm-oak`, `hinoki-morning`, `walnut-atelier`, `kyoto-stone`, `linen-studio`, `cedar-sun`, `slate-gallery`, `terracotta-warm` (all 8 verified WCAG AA/AAA across every caption zone) |
| **Audio Master** | 108 BPM beat-locked `audio/mori_master_30s.m4a` — *Downtown Boogie* by Bryan Teoh (FreePD.com, **CC0-1.0 Public Domain**, commercial use permitted, no attribution required) + MIT procedural Foley SFX (-14.03 LUFS / -3.07 dBTP) |
| **Offline Determinism** | `external_requests === 0`, `det_max_diff === 0`, `console_errors === 0`, `page_errors === 0` |

## 2. Deterministic Renderer Contract (`index.html`)

`index.html` exposes the Motion3D deterministic timeline controller on `window.__KINO_RENDER__`:

- `window.__KINO_RENDER__.seek(tSec)` — Renders exact deterministic frame at `tSec ∈ [0, 30]`.
- `window.__KINO_RENDER__.seekBlurred(tSec, shutterSec, samples)` — Runs WebGL2 `RGBA16F` linear-light optical shutter accumulation (`samples = 16` on high-speed whip/unfold/flip beats, clamped cleanly inside `HARD_CUTS`).
- `window.__KINO_RENDER__.setSkin(skinId)` / `applyConfig({ palette: { id } })` — Switches live between all 8 calibrated desk & lighting skins.
- `window.__KINO_RENDER__.getBeatGrid()` — Returns the 108 BPM 54-beat grid and all 19 scene boundaries.

## 3. Customizing for Your App or Brand

1. **Swap App Screens & Copy**: Edit `lib/ui_screens.js` to replace the default *Mori* tea ritual copy, shelf cards, journal polaroid, tasting wheel metrics, and App Store endplate badge with your own product UI and concise headlines (keep <= 8 English words per shot).
2. **Swap Product Artwork / Icons**: Update the inline data-URI images inside `lib/assets_data.js` so everything remains 100% self-contained with zero external network fetches.
3. **Select a Studio Skin**: Pass `?skin=walnut-atelier` (or any of the 8 IDs in `references/design-tokens.json`) in the browser URL or call `window.__KINO_RENDER__.setSkin("slate-gallery")` before capture.
4. **Preserve Beat Locks**: Keep hard cuts aligned to `beat_grid.json` downbeats (`108 BPM = 0.5556s/beat`) so the 3D hinge unfold (`8.0556s`), mid-air 3D flip (`10.8333s`), 3-check cascade (`14.72s / 15.00s / 15.28s`), horn climax (`15.5556s`), and finale button hit (`28.8889s`) stay locked to the brass soundtrack.

## 4. Local Deterministic 1080p60 MP4 Render ($0/render)

```bash
# 1. Inspect offline in any local static server (or open preview with Chrome)
npx serve .

# 2. Fast QA contact sheet (Node 22+ zero-Python Chrome CDP)
node scripts/render_video.mjs index.html --qa-sheet out/mori_qa.png

# 3. Full 1080p60 BT.709 MP4 with 16-sample GPU motion blur + CC0 108 BPM audio mux
python3 scripts/render_mori_60fps.py --skin warm-oak --out out/mori_1080p60.mp4
```

## 5. Licensing & Audio Provenance

- **Code, 3D Stage, Procedural UI & Foley SFX**: MIT License (`LICENSE`).
- **Music Track**: *Downtown Boogie* by Bryan Teoh (FreePD.com), dedicated under **CC0 1.0 Universal (Public Domain)** — see `MUSIC_LICENSE_PROVENANCE.json` for source & Archive.org preservation links.
