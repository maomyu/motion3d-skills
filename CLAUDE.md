# CLAUDE.md — Motion3D Agent Skills & 3D Web Starters

This repository contains **8 self-contained MIT Agent Skills** (router + 3 starters + 4 design & 3D craft skills) for Three.js / WebGL2 3D websites and deterministic HTML-to-MP4 launch videos, plus a zero-dependency local preview server and live catalog routing via Motion3D MCP.

## First-Run Onboarding (60-Second Wow Rule)

If a new user asks *"how do I use motion3d / test it / show me a demo / 刚装好怎么用 / 演示个效果"*:
1. Do **not** dump raw taxonomy specs. Offer our 3 most visually jaw-dropping free MIT demos: **(1)** Dark 3D crystal hero (`stratum-echo` + local HTTP preview), **(2)** 16:9 3D exploded hardware cutaway film (`turbine-cutaway-exploded-view` → `out/demo_qa.png`), or **(3)** 16:9 3D voxel wave & particle galaxy reel (`voxel-terrain-galaxy-reel` → `out/demo_qa.png`), plus `dither-tide` / `vertical-velocity-sting` if they want a React shader or 9:16 social short.
2. If they say *"just show me the coolest one"*, immediately install & render `./out/demo_qa.png` (~7s) or launch a 60fps preview so they see jaw-dropping visual output on Turn 1, then offer to customize it for their brand.

## Quick Commands

```bash
# Instant local preview of all bundled 3D/WebGL2 & HTML motion starters (zero npm install)
npm run dev

# Check local Chrome + FFmpeg video render environment (zero Python required on Node 22+)
npm run check:render

# Connect Remote Streamable HTTP MCP (zero install, zero API key for all 49 free MIT assets)
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp

# Or connect local auto-extract stdio MCP
claude mcp add motion3d -- npx -y motion3d-mcp
```

## Repository Map

- `skills/motion3d/` — Master Taxonomy v2 router (`5+1` pillars, 49 free MIT assets, 4 free MIT design/3D craft skills, 3 browser tools, 395 live catalog assets via MCP or zero-MCP CLI).
- `skills/dither-tide-shader/` — Complete 8-file 60fps WebGL2 4×4 Bayer ordered-dither fluid shader (`references/demo/`) + native React `<DitherTideCanvas />` (`references/react/DitherTideCanvas.tsx`).
- `skills/code-diff-devtool-launch/` — 16:9 20s developer-tool & CLI launch video skill (`references/starter-template.html`, `references/shot-grammar.md`, `scripts/render_video.mjs`, `scripts/render_video.py`).
- `skills/vertical-velocity-sting/` — 9:16 12s vertical SaaS UI motion sting (`references/starter-template.html`, `scripts/render_video.mjs`, `scripts/render_video.py`).
- `skills/extract-design-md/` — Reference URL / HTML / screenshot → strict `DESIGN.md` token specification.
- `skills/threejs-60fps-craft/` — Production Three.js / WebGL2 60fps & ACES 85/15 lighting guardrails.
- `skills/web-taste-100-audit/` — 100-point quantified Anti-AI-Slop & Mobile 390px overflow audit.
- `skills/image-to-3d-hero/` — Static image → 60fps offline WebGL2 2.5D depth-parallax hero (`references/depth-parallax-hero-template.html`).
- `scripts/dev-preview.mjs` — Local static server exposing `/dither-tide/`, `/code-diff-launch/`, `/vertical-velocity/`, and `/image-to-3d-hero/`.

## Deterministic Video Workflow (`window.__KINO_RENDER__.seek(t)`)

When editing or rendering any Video Skill:
1. Read that skill's `SKILL.md`, `references/shot-grammar.md`, and `references/design-tokens.json` first.
2. Prefer passing a `--config brand.json` override rather than rewriting animation timing math.
3. Always render a fast (~3s) 3×2 QA contact sheet first and inspect it before exporting full 1080p MP4:
   ```bash
   node skills/code-diff-devtool-launch/scripts/render_video.mjs \
     skills/code-diff-devtool-launch/references/starter-template.html \
     --config brand.json --qa-sheet out/qa.png
   ```
4. Export full deterministic 1080p MP4 (frame-exact `seek(t)` capture piped into FFmpeg, `$0/render`):
   ```bash
   node skills/code-diff-devtool-launch/scripts/render_video.mjs \
     skills/code-diff-devtool-launch/references/starter-template.html \
     --config brand.json --out out/launch.mp4
   ```

## License & Commercial Client Handoff

- **Everything inside this repository (all 8 bundled skills + all 49 free catalog assets)**: **MIT License** — modify, self-host, deliver in paid client repositories, and ship commercially with zero attribution required.
- **Full Pro catalog (395 live assets at https://motion3d.dev)**: Motion3D Commercial License permits unlimited modification and delivery in finished commercial client websites/videos without attribution; reselling raw template packages or redistributing prompt packs is prohibited.
