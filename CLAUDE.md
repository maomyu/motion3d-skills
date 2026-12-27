# CLAUDE.md — Motion3D Agent Skills v3.4 (WebGPU / TSL / Tri-Delivery Cinema / Neural Cloth)

This repository contains **13 self-contained MIT Agent Skills** (master router + 4 offline starters incl. `cinema-breakdown-reel` + **8 MIT 3D/WebGPU craft & pipeline skills**) for Three.js WebGPU/TSL & WebGL2 3D websites, AI GLB optimization + `.bake` studio radiosity, neural cloth physics, and deterministic 4K/1080p 60fps HTML-to-MP4 Tri-Delivery cinema, plus a zero-dependency local preview server and live catalog routing across **`428+` assets** via **`motion3d-mcp@2.6.0` (17 local / 13 remote tools incl. 0-credit `extract_brand_dna`)** and `/studio/?mode=ai`.

## First-Run Onboarding (60-Second Wow Rule)

If a new user asks *"how do I use motion3d / test it / show me a demo / 刚装好怎么用 / 演示个效果"*:
1. Do **not** dump raw taxonomy specs. Offer our most visually jaw-dropping free MIT demos: **(1)** Dark 3D crystal hero (`stratum-echo` + local HTTP preview), **(2)** Tri-Delivery 4K Cinema + Interactive Hero (`skills/threejs-dual-cinema/references/dual-cinema-starter.html`), **(3)** 16:9 3D exploded hardware cutaway film (`turbine-cutaway-exploded-view` → `out/demo_qa.png`), or **(4)** 60fps Neural Silk Cloth (`skills/neural-cloth-physics/references/cloth-preview.html`) / WebGPU TSL blocks (`webgpu-tsl-blocks`).
2. If they say *"just show me the coolest one"*, immediately install & render `./out/demo_qa.png` (~7s) or launch `npm run dev` so they see real 60fps visuals on Turn 1, then offer to customize it for their brand.

## Quick Commands

```bash
# Instant local preview of all 7 bundled 3D/WebGL2/Dual-Cinema/Cloth/GLB starters (zero npm install)
npm run dev

# Verify all 13 skills, 8 craft/pipeline skills, offline starters & zero-CDN compliance
npm run verify

# Check local Chrome / Playwright + FFmpeg video render environment
npm run check:render

# 1-line MCP setup (claude-code | cursor | codex | windsurf | antigravity | cline)
npx motion3d-mcp setup claude-code

# Connect Remote Streamable HTTP MCP (zero install, zero API key for free MIT catalog)
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp

# Or connect local auto-extract stdio MCP (motion3d-mcp@2.6.0 · 17 local / 13 remote tools)
claude mcp add motion3d -- npx -y motion3d-mcp

# Authorize your account in a browser and inspect project readiness
npx motion3d-mcp login
npx motion3d-mcp status
npx motion3d-mcp verify ./src --framework nextjs-app-router --mobile-qa --sheet out/sheet.png --offline
```

## Account and delivery

Use OAuth 2.1 in supported remote hosts. On Stdio use `npx motion3d-mcp login` or `npx motion3d-mcp login --device`. Read `get_account_entitlements` with no arguments for the plan and trial allowance, or with both `type` and `slug` for the current asset decision. AI Connect turns green after a paired, nonempty `list_motion3d_tools` or `search_motion3d_works` result.

Treat `locked_preview` as preview-only. Show its modules, slots, color swatches and returned actions, via the MCP Apps card or equivalent text. For Pro works offer the returned direct `/buy/work/<slug>/` link at **$7.20 / ¥49.90**. Pro video skills require membership. A signed-in free account may explicitly claim one reviewed Pro work study per Shanghai calendar month. Retry a purchased installation after the entitlement is granted.

Use the commercial releases feed for version and industry discovery. The owner's certificate library records the client's project alias and asset version. Members can share approved rendering output through expiring, revocable private brand review links. [AI Connect](https://motion3d.dev/studio/?mode=ai) · [Versioned releases](https://motion3d.dev/api/v2/releases/whats-new)

## Repository Map (13 Self-Contained MIT Skills)

- `skills/motion3d/` — Master v3.4 router (Taxonomy `v2.1.0`, 9 Capabilities + `renderer`) dispatching **12 sibling MIT skills** (incl. **8 MIT Craft/Pipeline Skills** + 4 offline starters), **26 free `@motion3d` Shadcn blocks** (12 free works + 14 free TSL blocks), unified **`/studio/`** + `/studio/?mode=ai` + **11 free browser 3D tools** (incl. `/tools/3d-camera-previs/` & `/tools/4k-cinema-recorder/`), **all 119+ open watermark-free previews** (`/preview/<slug>/?clean=1`), **18 ComfyUI camera shot scripts**, and **`428+` live catalog assets** (`119` works: `40/35/16/28` + `309` video skills) via `motion3d-mcp@2.6.0` (17 local / 13 remote tools incl. 0-credit `extract_brand_dna` & universal `verify --mobile-qa --sheet --offline`) or zero-MCP CLI.
- `skills/cinema-breakdown-reel/` *(v1.1)* — 18s 16:9 Ultra HD 60fps architectural process-breakdown film skill (2D Plan → Wireframe → Clay/Depth/Normal sweeps → live Take Control + 5-gate QA).
- `skills/threejs-60fps-craft/` *(v3.1 · 40-Point)* — Dual-stack WebGL2 & WebGPU/TSL 60fps craft rules (`GPUTierDetector` 4-tier scaling, `<= 220KB gz` WebGPU payload budget vs un-treeshaken `three.webgpu.js + three.tsl.js = 464.8 KB gz`, `await renderer.init()` + `await renderer.compileAsync()`, Compute→WebGL2 fallback, DPR `<= 2`, hard `cancelAnimationFrame` / `setAnimationLoop(null)`, ACES 85/15).
- `skills/threejs-dual-cinema/` *(v3.2 Tri-Delivery)* — One Codebase, Three Deliverables: `window.__KINO_RENDER__.seek(t)` (`max_diff === 0`) + `--pass beauty|clay|depth|normal` + `--flicker-audit` + optional pure-MIT `animejs@^5.0.1` clock delivering 60fps "Take Control" interactive 3D hero + 4K/1080p 60fps trailer MP4 + anti-bleed AI-video control masters (`references/dual-cinema-starter.html`, `references/threejs-pass-override.mjs`, `references/render-4k-mp4.mjs`).
- `skills/webgpu-tsl-blocks/` *(v3.1)* — Three.js r187+ `WebGPURenderer` + `three/tsl` shader node guide (14 free MIT `@motion3d/tsl-*` Shadcn blocks across Zone A/B, XeGTAO + `builtinAOContext`, 8-Pass Bloom, RectAreaLightShadow, Newton SSR, TAAU, Motion Blur, Strand Physics, Reaction-Diffusion, optional pure-MIT `animejs@^5.0.1`, GLSL→TSL cheatsheet, `references/tsl-starter-scene.mjs`).
- `skills/ai-glb-to-webgpu/` *(v3.1)* — Tripo / Meshy / Hunyuan3D / Rodin 15–40MB → `~1.0 MB` 60fps mobile hero pipeline + rigid-body `.bake` precomputed multi-bounce radiosity & contact shadow cache (`references/optimize-ai-glb.sh`, `references/webgpu-glb-hero.html` with A–D auditor & 5 light tents).
- `skills/neural-cloth-physics/` *(v3.0)* — Browser-native 60fps silk/couture/inflatable cloth combining Apache-2.0 NeDO (`~26KB` FP16 WGSL Compute) patterns with zero-dep `24×24` WebGL2 XPBD fallback (`references/cloth-dual-solver.js`, `references/cloth-preview.html`, `references/THIRD_PARTY_NOTICE.txt`).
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

- **Everything inside this repository (all 13 bundled skills + free catalog assets)**: **MIT License** (with Apache-2.0 NOTICE attribution in `skills/neural-cloth-physics/references/THIRD_PARTY_NOTICE.txt` for NeDO neural potential-solver patterns) — modify, self-host, and deliver in paid client repositories commercially.
- **Licensed Pro packages (107 works and 268 video skills)**: Motion3D Commercial License permits unlimited modification and delivery in finished commercial client websites/videos without attribution; reselling raw template packages or redistributing prompt packs is prohibited.
