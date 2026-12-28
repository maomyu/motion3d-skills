# Mori — 3D Foldable Desk App Launch Film (`mori-desk-foldable-promo`)

A deterministic **30.0s · 1920×1080 · 60fps** tactile 3D foldable-device & warm oak desk App launch film built with pure offline **Three.js r187 WebGL2**, **16-sample `RGBA16F` GPU linear-light optical motion blur**, **8 studio desk skins**, and a **108 BPM CC0-1.0 brass soundtrack**.

## Quick Start

1. Serve the folder locally (ES modules require HTTP):
   ```bash
   python3 -m http.server 8120
   # Open http://127.0.0.1:8120/index.html
   ```
2. Click **Play** and **Sound** to audition the 30s timeline synced to the CC0 108 BPM brass soundtrack, or switch between all 8 calibrated desk skins in the top-right pill bar.
3. Export a deterministic 1080p60 BT.709 MP4 locally ($0/render):
   ```bash
   node scripts/render_video.mjs index.html --qa-sheet out/mori_qa.png
   python3 scripts/render_mori_60fps.py --skin warm-oak --out out/mori_1080p60.mp4
   ```

## Package Contents

- `index.html` — Offline Three.js r187 WebGL2 stage + `RGBA16F` GPU motion blur accumulator + interactive HUD
- `lib/three-webgl2.min.js`, `lib/three.core.js` — Bundled Three.js r187 WebGL2 runtime (zero CDN requests)
- `lib/stage_3d.js` — 19-scene beat-locked 3D camera, articulating foldable hinge, titanium phone, pencil & desk lighting
- `lib/ui_screens.js` — High-DPI procedural UI screens, floating 3D cards & 8 studio desk skin definitions
- `lib/assets_data.js` — Inline procedural/raster texture assets (zero external fetches)
- `audio/mori_master_30s.m4a` — 30.000s 108 BPM mastered soundtrack (-14.03 LUFS)
- `MUSIC_LICENSE_PROVENANCE.json` & `beat_grid.json` — Full CC0-1.0 provenance & 108 BPM beat/scene grid
- `SKILL.md`, `references/design-tokens.json`, `references/shot-grammar.md` — AI Agent Skill instructions & shot blueprint
- `scripts/render_video.mjs`, `scripts/render_video.py`, `scripts/render_mori_60fps.py` — Local deterministic MP4 renderers

## License

- Source code & procedural SFX: **MIT License** (`LICENSE`)
- Soundtrack (*Downtown Boogie* by Bryan Teoh, FreePD.com): **CC0 1.0 Universal** (`MUSIC_LICENSE_PROVENANCE.json`)
