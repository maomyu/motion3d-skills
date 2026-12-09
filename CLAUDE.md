# CLAUDE.md — Motion3D Agent Skills v3.0 (WebGPU / TSL / Dual Cinema / Neural Cloth)

This repository contains **12 self-contained MIT Agent Skills** (master router + 3 offline starters + **8 MIT 3D/WebGPU craft & pipeline skills**) for Three.js WebGPU/TSL & WebGL2 3D websites, AI GLB optimization, neural cloth physics, and deterministic 4K/1080p 60fps HTML-to-MP4 launch cinema, plus a zero-dependency local preview server and live catalog routing across **`417+` assets** via **`motion3d-mcp@2.0.0`**.

## First-Run Onboarding (60-Second Wow Rule)

If a new user asks *"how do I use motion3d / test it / show me a demo / 刚装好怎么用 / 演示个效果"*:
1. Do **not** dump raw taxonomy specs. Offer our most visually jaw-dropping free MIT demos: **(1)** Dark 3D crystal hero (`stratum-echo` + local HTTP preview), **(2)** Dual-Output 4K Cinema + Interactive Hero (`skills/threejs-dual-cinema/references/dual-cinema-starter.html`), **(3)** 16:9 3D exploded hardware cutaway film (`turbine-cutaway-exploded-view` → `out/demo_qa.png`), or **(4)** 60fps Neural Silk Cloth (`skills/neural-cloth-physics/references/cloth-preview.html`) / WebGPU TSL blocks (`webgpu-tsl-blocks`).
2. If they say *"just show me the coolest one"*, immediately install & render `./out/demo_qa.png` (~7s) or launch `npm run dev` so they see real 60fps visuals on Turn 1, then offer to customize it for their brand.

## Quick Commands

```bash
# Instant local preview of all bundled 3D/WebGL2/Dual-Cinema/Cloth/GLB starters (zero npm install)
npm run dev

# Verify all 12 skills, 8 craft/pipeline skills, offline starters & zero-CDN compliance
npm run verify

# Check local Chrome / Playwright + FFmpeg video render environment
npm run check:render

# Connect Remote Streamable HTTP MCP (zero install, zero API key for free MIT catalog)
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp

# Or connect local auto-extract stdio MCP (motion3d-mcp@2.0.0)
claude mcp add motion3d -- npx -y motion3d-mcp
```

## Repository Map (12 Self-Contained MIT Skills)

- `skills/motion3d/` — Master v3.2 router dispatching **8 MIT Craft/Pipeline Skills**, **26 free `@motion3d` Shadcn blocks** (12 free works + 14 free TSL blocks), **11 free browser 3D tools** (incl. `/tools/3d-camera-previs/` & `/tools/4k-cinema-recorder/`), **18 ComfyUI camera shot scripts**, and **`417+` live catalog assets** (`108` works + `309` video skills) via `motion3d-mcp@2.0.0` or zero-MCP CLI.
- `skills/threejs-60fps-craft/` *(v3.1)* — Dual-stack WebGL2 & WebGPU/TSL 60fps craft rules (`<= 220KB gz` WebGPU payload budget vs `458.6KB gz` `three.webgpu.nodes.js`, `await renderer.init()`, Compute→WebGL2 fallback, DPR `<= 2`, hard `cancelAnimationFrame` / `setAnimationLoop(null)`, ACES 85/15).
- `skills/threejs-dual-cinema/` *(v3.2 Tri-Delivery)* — One Codebase, Three Deliverables: `window.__KINO_RENDER__.seek(t)` (`max_diff === 0`) + `--pass beauty|clay|depth|normal` delivering 60fps "Take Control" interactive 3D hero + 4K/1080p 60fps trailer MP4 + anti-bleed AI-video control masters (`references/dual-cinema-starter.html`, `references/threejs-pass-override.mjs`, `references/render-4k-mp4.mjs`).
- `skills/webgpu-tsl-blocks/` *(NEW v3.0)* — Three.js r187+ `WebGPURenderer` + `three/tsl` shader node guide (Liquid Glass, Fast GTAO, Selective HDR Bloom, Curl-Noise Compute Particles, Holo Foil, Noise Dissolve, GLSL→TSL cheatsheet, 8 `@motion3d/tsl-*` Shadcn installs, `references/tsl-starter-scene.mjs`).
- `skills/ai-glb-to-webgpu/` *(NEW v3.0)* — Tripo / Meshy / Hunyuan3D / Rodin 15–40MB → `~1.0 MB` 60fps mobile hero pipeline (`references/optimize-ai-glb.sh`, `references/webgpu-glb-hero.html` with A–D auditor & 5 light tents).
- `skills/neural-cloth-physics/` *(NEW v3.0)* — Browser-native 60fps silk/couture/inflatable cloth combining Apache-2.0 NeDO (`~26KB` FP16 WGSL Compute) patterns with zero-dep `24×24` WebGL2 XPBD fallback (`references/cloth-dual-solver.js`, `references/cloth-preview.html`, `references/THIRD_PARTY_NOTICE.txt`).
- `skills/extract-design-md/` — Reference URL / HTML / screenshot → strict `DESIGN.md` token specification.
- `skills/web-taste-100-audit/` — 100-point quantified Anti-AI-Slop & Mobile 390px overflow audit.
- `skills/image-to-3d-hero/` — Static image → 60fps offline WebGL2 2.5D depth-parallax hero (`references/depth-parallax-hero-template.html`).
- `skills/dither-tide-shader/` — Complete 8-file 60fps WebGL2 4×4 Bayer ordered-dither fluid shader + native React `<DitherTideCanvas />`.
- `skills/code-diff-devtool-launch/` — 16:9 20s developer-tool & CLI launch video skill.
- `skills/vertical-velocity-sting/` — 9:16 12s vertical SaaS UI motion sting.
- `scripts/dev-preview.mjs` — Local static server exposing `/dither-tide/`, `/dual-cinema/`, `/ai-glb-hero/`, `/neural-cloth/`, `/image-to-3d-hero/`, `/code-diff-launch/`, and `/vertical-velocity/`.

## Deterministic Video Workflow (`window.__KINO_RENDER__.seek(t)`)

When editing or rendering any Video Skill or Dual Cinema composition:
1. Read that skill's `SKILL.md` and starter template first.
2. Verify determinism (`--verify-determinism` → `max_diff === 0`) and render a fast (~4s) 3×2 `--qa-sheet` before full 1080p/4K MP4 export:
   ```bash
   node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
     skills/threejs-dual-cinema/references/dual-cinema-starter.html \
     --verify-determinism --qa-sheet out/qa.png
   ```
3. Export full 1080p or 4K 60fps MP4 locally for `$0`:
   ```bash
   node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
     skills/threejs-dual-cinema/references/dual-cinema-starter.html \
     --4k --fps 60 --out out/trailer-4k.mp4
   ```

## License & Commercial Client Handoff

- **Everything inside this repository (all 12 bundled skills + free catalog assets)**: **MIT License** (with Apache-2.0 NOTICE attribution in `skills/neural-cloth-physics/references/THIRD_PARTY_NOTICE.txt` for NeDO neural potential-solver patterns) — modify, self-host, and deliver in paid client repositories commercially.
- **Full Pro catalog (`417+` live assets at https://motion3d.dev)**: Motion3D Commercial License permits unlimited modification and delivery in finished commercial client websites/videos without attribution; reselling raw template packages or redistributing prompt packs is prohibited.
