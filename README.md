<div align="center">

**English** · [简体中文](README.zh-CN.md)

# Motion3D Skills v3.5 (`motion3d-skills`)

**Motion3D (`https://motion3d.dev`) provides 14 self-contained MIT Agent Skills (including the flagship 30s 60fps 3D foldable desk App launch film `mori-desk-foldable-promo`), a native Claude Code Plugin, and a browser AI 3D Website Builder (`/create/`) — build 60fps Three.js / WebGPU / TSL landing pages, shrink 40MB AI GLBs to ~1MB, and render $0 4K/1080p launch MP4s locally or straight in the browser via WebCodecs.**

[![Version](https://img.shields.io/badge/Version-3.5.0-0ea5e9.svg)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Create Online](https://img.shields.io/badge/Browser_AI_3D_Builder-%2Fcreate%2F-16a34a.svg)](https://motion3d.dev/create/)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0284c7.svg)](https://mcp.motion3d.dev/)
[![Offline Skills](https://img.shields.io/badge/Offline_MIT_Skills-14_Self--Contained-2563eb.svg)](#what-ships-inside-this-repo-14-self-contained-mit-skills)
[![Shadcn Registry](https://img.shields.io/badge/Free_%40motion3d_Blocks-26_Shadcn_Blocks-16a34a.svg)](#26-free-motion3d-shadcn-blocks-12-works--14-tsl-blocks)
[![Live MCP Catalog](https://img.shields.io/badge/Live_Catalog-430_Assets-7c3aed.svg)](https://motion3d.dev/)

Works with **Claude Code · Cursor · ChatGPT · OpenAI Codex · Antigravity · DeepSeek (Cherry Studio / Harness) · Trae · Windsurf · Cline**

[Create 3D Website Online (`/create/`)](https://motion3d.dev/create/) · [简体中文指南](README.zh-CN.md) · [How to Build a 3D Website](https://motion3d.dev/learn/how-to-build-a-3d-website/) · [Free MIT Gallery](https://motion3d.dev/free/) · [310 Video Skills](https://motion3d.dev/skills/) · [13 Browser 3D Tools](https://motion3d.dev/tools/) · [MCP v2.7 Setup](https://motion3d.dev/mcp/)

</div>

---

## Choose Your Workflow (Browser Studio or Local Agent Skills)

- **Want a live 60fps 3D website or 1080p code video without installing anything?** Try **[Motion3D Create](https://motion3d.dev/create/)** — anchor from 120+ open-preview 3D blueprints or 310 video styles (led by Mori 30s 60fps 3D foldable desk flagship), generate a live `*.motion3d.site` sandbox in ~40s (500 free signup credits), bind a custom CNAME domain, export clean source ZIP, or render 1080p MP4 in-browser via WebCodecs.
- **Want your coding agent (Claude Code / Cursor / Codex) to write 60fps WebGPU/TSL & HTML-to-MP4 code locally?** Install these **14 self-contained MIT skills** (`npx skills add maomyu/motion3d-skills`) and optionally connect **`motion3d-mcp@2.7.0`** (17 local stdio tools / 13 hosted remote HTTP tools, plus `.mcpb` one-click Claude Desktop package).

---

## Motion3D Skills v3.5

Motion3D Skills 3.5.0 ships **`mori-desk-foldable-promo`** (30.0s 60fps offline Three.js r187 warm-oak 3D foldable desk App launch film with 16-sample RGBA16F GPU linear-light motion blur, 8 desk skins, and 108 BPM CC0-1.0 brass soundtrack) alongside OAuth 2.1 account access, 0-credit `extract_brand_dna`, and **`motion3d-mcp@2.7.0`** (**17 local stdio / 13 remote HTTP tools**, **430 catalog assets**: 120 3D works + 310 Video Skills). The **14 bundled MIT skills** cover these production workflows:

| Frontier | New / Upgraded MIT Skill | What It Unlocks (100% Offline Starters Included) |
|---|---|---|
| **0. 3D Foldable Launch Film** | [`mori-desk-foldable-promo`](skills/mori-desk-foldable-promo/SKILL.md) *(v5.0 · NEW)* | **30.0s @ 60fps Tactile Warm-Oak 3D Foldable Desk App Promo:** Pure offline Three.js r187 WebGL2 with articulating 3D foldable hinge, anodized titanium phone, floating 3D UI cards, **16-sample `RGBA16F` GPU linear-light optical motion blur**, **8 calibrated WCAG-verified studio desk skins**, and **108 BPM CC0-1.0 brass soundtrack** (`MUSIC_LICENSE_PROVENANCE.json` + `beat_grid.json` included). |
| **1. Tri-Delivery 4K Cinema** | [`threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) *(v3.2)* | **One Codebase, Three Deliverables:** Author ONE deterministic Three.js r187+ WebGPU/TSL or WebGL2 scene (`window.__KINO_RENDER__.seek(t)`, `max_diff === 0`) + `--pass beauty\|clay\|depth\|normal` + `--flicker-audit` + optional pure-MIT `animejs@^5.0.1` clock for **$0 4K/1080p 60fps H.264 MP4 trailers**, anti-bleed AI-video 3D camera control masters, AND seamless **"Take Control"** unlock into an interactive 60fps 3D hero. |
| **2. WebGPU + TSL Shaders** | [`webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) *(v3.1)* | Production **Three.js r187+ `WebGPURenderer` + `three/tsl`** craft replacing fragile GLSL strings & `onBeforeCompile` hacks: **14 free MIT `@motion3d/tsl-*` Shadcn blocks** across Zone A (Fragment-Safe: Liquid Glass Card, XeGTAO + `builtinAOContext`, 8-Pass Bloom, Newton SSR, TAAU, Holo Foil, Dissolve, Volumetric Godrays, Ripple Refraction) & Zone B (Compute: RectAreaLightShadow Softbox, Motion Blur, Curl Fluid, Strand Physics, Reaction-Diffusion) + optional pure-MIT `animejs@^5.0.1` + GLSL→TSL cheatsheet. |
| **3. AI 3D → ~1MB + `.bake`** | [`ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) *(v3.1)* | Compress raw 15–40MB **Tripo, Meshy, Hunyuan3D, and Rodin** GLBs down to **`~1.0 MB`** 60fps mobile heroes (`gltf-transform` Meshopt + 1024px WebP/KTX2 CLI, A–D mobile budget auditor, center/ground normalization, rigid-body `.bake` precomputed multi-bounce radiosity & contact shadow cache, 5 studio light-tent presets, + [online GLB tool](https://motion3d.dev/tools/glb-viewer-and-compressor/)). |
| **4. Neural Cloth Physics** | [`neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) *(v3.0)* | Browser-native 60fps silk, couture & inflatable-packaging heroes combining **Apache-2.0 NeDO (`~26 KB` FP16 WebGPU WGSL Compute)** potential-solver patterns with a zero-dependency **`24×24` WebGL2 XPBD fallback** + sphere/cursor collision truncation (`THIRD_PARTY_NOTICE.txt` included). |
| **5. Dual-Stack 60fps Law** | [`threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) *(v3.1 · 40-Point)* | Keeps all 7 proven WebGL2 laws + adds **`GPUTierDetector` 4-tier hardware auto-scaling** (`desktop`/`mobile`/`weak`/`fallback` via real `onSubmittedWorkDone()` queue timing) & the **WebGPU + TSL Dual-Stack Contract**: measured payload budgets (`three.module.js` `126.4 KB gz` vs `three.webgpu.js` `258.5 KB gz` vs un-treeshaken `three.webgpu.js + three.tsl.js` **`464.8 KB gz`** → enforce tree-shaking or Poster-First dynamic import `<= 220 KB gz`), `await renderer.init()` + `await renderer.compileAsync()` zero-flash veil, and Compute→WebGL2 fallback rules. |

<p align="center">
  <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4">
    <img src="assets/launch-film-poster.jpg" width="840" alt="Motion3D Skills 20-second 1080p 60fps Launch Film with Sound — Click to watch or download MP4" />
  </a><br />
  <sub>
    ▶ <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4"><b>Watch / Download 20s 1080p 60fps Showcase Film with Sound (13 MB · GitHub Release)</b></a> ·
    Includes <a href="CLAUDE.md"><code>CLAUDE.md</code></a> &amp; <a href="AGENTS.md"><code>AGENTS.md</code></a> ·
    Zero-dependency <a href="#try-all-offline-starters-in-10-seconds"><code>npm run dev</code></a> local studio
  </sub>
</p>

---

## Step 1 — Connect to Your AI Tool (Pick 1 Row · Zero API Key Needed)

| Your AI Tool | Recommended Setup (Free · Zero Key) | Auto-Extracts Files Into Your Folder? |
|---|---|---|
| **Claude Code / Cursor / Codex / Antigravity / Cherry Studio / Trae** | **Skills Pack** (`npx skills add maomyu/motion3d-skills`) **or Local MCP** (`npx -y motion3d-mcp`) | **Yes** — installs all 13 MIT skills & extracts catalog assets straight to disk |
| **DeepSeek Harness (`dsh`) or any agent without MCP** | **Skills Pack**: `npx skills add maomyu/motion3d-skills` (uses built-in zero-MCP `motion3d_cli.mjs`) | **Yes** — built-in Node CLI searches & installs directly |
| **ChatGPT Web (Remote MCP only)** | Connect Remote URL: `https://mcp.motion3d.dev/mcp` | **Browse & download links only** (cannot write to your disk) |

### Copy-Paste Setup Commands (Zero API Key)

```bash
# Option 1 — Install all 13 self-contained MIT skills (router + 4 starters + 8 WebGPU/3D craft skills)
npx skills add maomyu/motion3d-skills

# Option 1B — Native Claude Code Plugin Marketplace (zero-config 13 MIT skills inside Claude Code)
/plugin marketplace add maomyu/motion3d-skills
/plugin install motion3d-skills@motion3d-skills

# Option 2 — 1-line MCP setup (motion3d-mcp@2.5.0 · 16 local / 12 remote tools · auto-merges with .bak backup)
npx motion3d-mcp setup claude-code   # or: cursor | codex | windsurf | antigravity | cline

# Option 3 — Direct Claude Code Stdio or Zero-Install Remote HTTP MCP
claude mcp add motion3d -- npx -y motion3d-mcp
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
```

Prefer a visual 2-step wizard? Open **[motion3d.dev/studio/?mode=ai](https://motion3d.dev/studio/?mode=ai)** to copy your agent's exact config and starter prompt. Using **Cursor, Cherry Studio (DeepSeek), Trae, Windsurf, or Antigravity** manually? Open **Settings → MCP → Add / Import JSON** and paste these 7 lines as-is (no API key needed):

```json
{
  "mcpServers": {
    "motion3d": {
      "command": "npx",
      "args": ["-y", "motion3d-mcp"]
    }
  }
}
```

### Connect an account and check access

Connect a compatible remote client with OAuth 2.1. Sign in on the Motion3D website and approve the requested scopes. In a terminal run `npx motion3d-mcp login`; for a terminal without a local browser use `npx motion3d-mcp login --device` and confirm the displayed code. Existing personal tokens still work with `activate`. The standalone Skills CLI accepts `MOTION3D_API_KEY` for legacy access. Use the official MCP client for an OAuth session.

Open AI Connect and follow its first-call prompt. The green indicator appears when a paired `list_motion3d_tools` or `search_motion3d_works` call returns a nonempty result. Call `get_account_entitlements` to see the account's plan and remaining trial, or pass both `type` and `slug` to check one asset. This read leaves the allowance intact.

A locked asset returns its public outline, editable slots, palette and available actions. MCP Apps hosts can display the preview card. All clients receive the same information as text. Each of the 107 Pro works has an open watermark-free live preview (`/preview/<slug>/?clean=1`) plus a direct single purchase at **$7.20 / ¥49.90** for commercial source access. Follow the work's `offer.buy_url` and retry delivery after the order grants access. The 268 Pro video skills require membership. A signed-in free account can confirm **one curated Pro work study per Shanghai calendar month** via the card's trial link. Rereading the same unit that month costs no additional trial.

Follow the versioned releases feed by industry. For a paid client project, a single-work buyer or current member can issue a commercial certificate for the asset version and project alias. Members can share rendered images or an MP4 with an expiring, revocable private brand review link. [AI Connect](https://motion3d.dev/studio/?mode=ai) · [Example single-work checkout](https://motion3d.dev/buy/work/chronos-atelier-film/) · [Commercial releases feed](https://motion3d.dev/api/v2/releases/whats-new)

---

## Step 2 — Copy-Paste a Plain-Language Prompt

- **One Codebase → 4K 60fps Trailer + Interactive Hero:**
  > *"Use `threejs-dual-cinema` to build a dark volumetric 3D hero for my hardware product 'Aether-IV' with deterministic `seek(t)` (`max_diff === 0`), crisp HTML typography, a 'Take Control' orbit unlock, and render a 6-frame QA sheet + 4K 60fps MP4."*
- **Modern Three.js r187+ WebGPU + TSL Shader:**
  > *"Use `webgpu-tsl-blocks` and `threejs-60fps-craft` to build a Liquid Glass + Selective HDR Bloom hero with tree-shaken `three/webgpu` (`<= 220 KB gz`), `await renderer.init()`, and clean WebGL2 fallback."*
- **Compress a 32MB Tripo / Meshy / Hunyuan3D / Rodin GLB:**
  > *"Use `ai-glb-to-webgpu` to compress `./raw-meshy.glb` down to `~1.0 MB` via Meshopt + 1024px WebP, verify Grade A mobile budget, ground it on `y = 0`, and stage it in the Obsidian Rim light tent."*
- **Interactive 60fps Neural Silk Cloth Hero:**
  > *"Use `neural-cloth-physics` to build a 60fps cursor-reactive couture silk hero using the NeDO FP16 WGSL Compute architecture with the zero-dependency `24×24` WebGL2 XPBD fallback."*

---

## Try All Offline Starters in 10 Seconds

```bash
git clone https://github.com/maomyu/motion3d-skills.git && cd motion3d-skills && npm run dev
```

Open `http://127.0.0.1:3000` (zero `npm install`!) to live-preview all 7 bundled interactive routes:
- `/dual-cinema/` — Deterministic 4K Cinema + "Take Control" 3D Hero
- `/ai-glb-hero/` — Offline GLB 2.0 A–D Mobile Budget Auditor + 5 Studio Light-Tent Presets
- `/neural-cloth/` — 60fps Interactive Silk / Couture / Inflatable Dual-Solver Preview
- `/image-to-3d-hero/` — Offline WebGL2 2.5D Depth-Map Parallax Hero
- `/dither-tide/` — 60fps 4-Color Bayer Ordered-Dither WebGL2 Fluid Shader
- `/code-diff-launch/` & `/vertical-velocity/` — 16:9 & 9:16 Deterministic HTML-to-MP4 Starters

Run `npm run verify` anytime to verify all 13 skills, 8 craft/pipeline skills, offline starters, and zero-CDN compliance. Run `npm run doctor` to check local Chrome / Playwright + FFmpeg readiness.

---

## 26 Free `@motion3d` Shadcn Blocks (`12` Works + `14` TSL Blocks)

Install any of Motion3D's **26 permanently free MIT `@motion3d` blocks** straight into React / Next.js / Vite with zero login and zero API key:

```bash
# Example: Install a 3D Hero or WebGPU TSL Liquid Glass Card block
npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json
npx shadcn@latest add https://motion3d.dev/r/tsl-liquid-glass-card.json
```

- **12 Free 3D / WebGL Works:** `neural-silk-hero`, `stratum-echo`, `dither-tide`, `halftone-swell`, `pelagic-glass`, `noctis-loom`, `nocturne-veil`, `solaia-louvre`, `cairn-seal`, `maren-desk`, `stride-carbon-runner`, `tactile-3d-dock` ([browse free gallery](https://motion3d.dev/free/)).
- **14 Free WebGPU + TSL Shader Blocks:** `tsl-liquid-glass-card`, `tsl-fast-gtao-stage`, `tsl-chromatic-bloom-hero`, `tsl-curl-fluid-compute`, `tsl-holographic-foil`, `tsl-noise-dissolve`, `tsl-volumetric-godrays`, `tsl-ripple-refraction`, `tsl-softbox-shadow`, `tsl-newton-ssr`, `tsl-taau-upscaler`, `tsl-motion-blur`, `tsl-strand-physics`, `tsl-reaction-diffusion`.

---

## What's Free (MIT) vs Full Live Catalog (`428+` Assets via `motion3d-mcp@2.5.0` · 16 Local / 12 Remote Tools)

| Pillar | Free (MIT · Zero Key) | Full Live Catalog | What It Covers | Live Hub |
|---|---:|---:|---|---|
| **3D Websites & Sections & UI & Shaders** (`work`) | **12 Works + 14 TSL Blocks** | **119+** | `websites` (`40`) · `sections` (`35`) · `components` (`16`) · `scenes-shaders` (`28`) · **119+ open live previews** (`/preview/<slug>/?clean=1`) · Taxonomy v2.1 (9 capabilities + `renderer`) | [motion3d.dev/templates](https://motion3d.dev/templates/) |
| **Visual Video Skills** (`video-skills`) | **41** | **309** | `commercial` (`208`: `launch-film`, `ui-demo`, `brand-ident`, `social-short`) & `editorial-craft` (`101`: `explainer`, `motion-craft`, `shot-pack`) | [motion3d.dev/skills](https://motion3d.dev/skills/) |
| **MIT Craft & Pipeline Skills** (`agent-skills-other`) | **8 Skills** *(100% Free)* | **8** | `threejs-60fps-craft` v3.1 · `threejs-dual-cinema` v3.2 · `webgpu-tsl-blocks` v3.1 · `ai-glb-to-webgpu` v3.1 · `neural-cloth-physics` v3.0 · `extract-design-md` v2.0 · `web-taste-100-audit` v2.0 · `image-to-3d-hero` v2.0 | [motion3d.dev/assets/agent-skills](https://motion3d.dev/assets/agent-skills/) |
| **Unified Studio & Free Browser 3D Tools** (`browser-tools`) | **11 Tools + `/studio/`** *(100% Free)* | **11** | [Unified Studio & AI Connect](https://motion3d.dev/studio/?mode=ai) · [3D Camera Pre-vis Generator](https://motion3d.dev/tools/3d-camera-previs/) · [4K Cinema Recorder](https://motion3d.dev/tools/4k-cinema-recorder/) · [GLB Viewer & Compressor](https://motion3d.dev/tools/glb-viewer-and-compressor/) · [WebGL Hero Generator](https://motion3d.dev/tools/webgl-hero-generator/) · [3D Showcase Mockup](https://motion3d.dev/tools/3d-showcase-mockup/) · [VFX Flipbook](https://motion3d.dev/tools/vfx-flipbook-generator/) · [3D Configurator Builder](https://motion3d.dev/tools/3d-product-configurator-builder/) · [Shopify 3D Embed](https://motion3d.dev/tools/shopify-3d-embed-generator/) · [3D TCO Calculator](https://motion3d.dev/tools/3d-ecommerce-tco-calculator/) · [Neural Cloth Lab](https://motion3d.dev/tools/neural-cloth-hero-lab/) · [3DGS Splat Portal](https://motion3d.dev/tools/3dgs-portal-hero-builder/) | [motion3d.dev/studio](https://motion3d.dev/studio/) · [motion3d.dev/tools](https://motion3d.dev/tools/) |

---

## What Ships Inside This Repo (13 Self-Contained MIT Skills)

Every skill directory is **100% self-contained** with its own MIT `LICENSE`, `SKILL.md`, `agents/openai.yaml`, and genuinely runnable offline `references/` starters (zero external CDN links):

| Skill Directory | Role | Format / Stack | Offline Ready? |
|---|---|---|---|
| [`skills/motion3d`](skills/motion3d/SKILL.md) | **Master Router v3.3** + index ([`catalog-index.json`](skills/motion3d/references/catalog-index.json)) + CLI ([`motion3d_cli.mjs`](skills/motion3d/scripts/motion3d_cli.mjs)) | Routes 12 sibling MIT skills (incl. 8 craft skills + 4 starters), 26 Shadcn blocks, `/studio/?mode=ai`, 11 tools, all 119+ open previews (`?clean=1`), 18 ComfyUI scripts & `428+` live assets via `motion3d-mcp@2.5.0` (16 local / 12 remote tools) | Yes |
| [`skills/cinema-breakdown-reel`](skills/cinema-breakdown-reel/SKILL.md) | **Cinema Starter #4 (v1.1)** — 18s 16:9 Ultra HD 60fps process-breakdown reel | 2D Plan → Wireframe → Clay/Depth/Normal optical sweeps → Take Control + 5-gate QA | Yes |
| [`skills/threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) | **Craft #1 (v3.1 · 40-Point)** — WebGL2 & WebGPU/TSL dual-stack + `GPUTierDetector` | `GPUTierDetector` 4-tier scaling, DPR `<=2`, hard pause, `<=220KB gz` budget (vs `464.8KB gz` un-treeshaken `three.webgpu.js + three.tsl.js`), `await renderer.init()` + `compileAsync()`, Compute fallback | Yes |
| [`skills/threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) | **Pipeline #2 (v3.2 Tri-Delivery)** — Interactive Hero + 4K MP4 + AI-Video Passes | `dual-cinema-starter.html` (`max_diff === 0` + Take Control + `--pass beauty\|clay\|depth\|normal`) + `render-4k-mp4.mjs` (`--flicker-audit`) + optional pure-MIT `animejs@^5.0.1` | Yes |
| [`skills/webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) | **Craft #3 (v3.1)** — Three.js r187+ `WebGPURenderer` & `three/tsl` shader library | 14 free MIT `@motion3d/tsl-*` blocks (Zone A/B, XeGTAO, 8-Pass Bloom, Softbox Shadow, Newton SSR, TAAU, Motion Blur, Strand Physics, Reaction-Diffusion) + `animejs@^5.0.1` + `tsl-starter-scene.mjs` | Yes |
| [`skills/ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) | **Pipeline #4 (v3.1)** — 15–40MB AI GLB → `~1.0 MB` + `.bake` Studio Radiosity | `optimize-ai-glb.sh` (Meshopt+WebP/KTX2) + rigid-body `.bake` precomputed lighting + `webgpu-glb-hero.html` (A–D auditor + 5 light tents) | Yes |
| [`skills/neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) | **Physics #5 (v3.0)** — NeDO (~26KB FP16 WGSL) + `24×24` WebGL2 XPBD Dual Solver | `cloth-dual-solver.js` + `cloth-preview.html` + Apache-2.0 `THIRD_PARTY_NOTICE.txt` | Yes |
| [`skills/extract-design-md`](skills/extract-design-md/SKILL.md) | **Craft #6** — Reference URL / screenshot → strict `DESIGN.md` tokens | WCAG contrast, type scale, radii, motion tokens | Yes |
| [`skills/web-taste-100-audit`](skills/web-taste-100-audit/SKILL.md) | **Craft #7** — 100-point Anti-AI-Slop & Mobile 390px overflow audit | Quantified P0/P1/P2 line-level fixes | Yes |
| [`skills/image-to-3d-hero`](skills/image-to-3d-hero/SKILL.md) | **Craft #8** — Single image → 60fps offline WebGL2 2.5D depth parallax hero | Runnable `depth-parallax-hero-template.html` + 4 lighting recipes | Yes |
| [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) | **Video Starter #1** — Developer-tool & CLI launch film | `16:9` · `20s` · `starter-template.html` + `render_video.mjs` / `render_video.py` | Yes |
| [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) | **Video Starter #2** — Vertical UI motion sting for Reels/Shorts/TikTok | `9:16` · `12s` · `starter-template.html` + `render_video.mjs` / `render_video.py` | Yes |
| [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) | **Shader Starter #3** — 4-color 4×4 Bayer ordered-dither fluid shader | WebGL2 · 60fps · React (`DitherTideCanvas.tsx`) + 8-file vanilla demo | Yes |

---

## Troubleshooting FAQ (4 Quick Fixes)

<details open>
<summary><b>1. Double-clicking <code>index.html</code> shows a blank or black screen?</b></summary>

Modern browsers block ES Modules (`Three.js` / `cloth-dual-solver.js`) over `file://`. Start a local HTTP server instead:
```bash
npm run dev
# or: node skills/motion3d/scripts/motion3d_cli.mjs preview ./hero
```
</details>

<details>
<summary><b>2. My WebGPU scene balloons initial JS above 220 KB gz on mobile?</b></summary>

Never import un-treeshaken `three.webgpu.js + three.tsl.js` (`464.8 KB gz`) eagerly. Follow `skills/threejs-60fps-craft/SKILL.md` v3.1: use `GPUTierDetector`, named tree-shaken imports from `"three/webgpu"` + `"three/tsl"`, or Poster-First dynamic `import("three/webgpu")` behind `await renderer.compileAsync()`.
</details>

<details>
<summary><b>3. Video render says FFmpeg or WebSocket is missing?</b></summary>

Run `npm run doctor` (or `node skills/threejs-dual-cinema/references/render-4k-mp4.mjs --check-env`). Zero-Python MP4 export needs **Node.js 22+** (or `playwright`), **Chrome/Edge**, and **FFmpeg** (`brew install ffmpeg` on macOS, `winget install Gyan.FFmpeg` on Windows).
</details>

<details>
<summary><b>4. Why did an asset ask me to sign in (OAuth 2.1 / <code>npx motion3d-mcp login</code>) or set <code>MOTION3D_API_KEY</code>?</b></summary>

That asset belongs to the Pro catalog. To unlock Pro works (`$7.20 / ¥49.90` single-work purchase or Pro membership) or confirm your free monthly curated trial slice, sign in with **OAuth 2.1** via a compatible remote MCP client (`https://mcp.motion3d.dev/mcp`) or run `npx motion3d-mcp login` (use `npx motion3d-mcp login --device` on a terminal without a local browser). Existing personal tokens and the standalone Skills CLI also continue to accept an optional `MOTION3D_API_KEY`. To stay 100% free with zero sign-in or key, ask your agent for **"free MIT assets only"** — all 13 bundled skills, all 119+ open 3D live previews, 26 free `@motion3d` Shadcn blocks, 41+ free video skills, and 11 free browser 3D tools work anonymously.
</details>

---

## License & Commercial Client Handoff

| Tier | License | Edit & Self-Host | Paid Client Repo Handoff | Resell Raw Templates |
|---|---|---|---|---|
| **This Repo (All 13 Skills, 8 Craft/Pipeline Skills, 26 Free Shadcn Blocks & Free Starter Assets)** | **[MIT License](LICENSE)** *(+ Apache-2.0 NOTICE for NeDO pattern in `neural-cloth-physics`)* | Yes (unlimited) | Yes | Permitted under MIT / Apache-2.0 notices |
| **Full Pro Catalog (`428+` Assets: `119+` Works & `309` Video Skills)** | **[Motion3D Commercial License](https://motion3d.dev/licensing/)** | Yes (unlimited) | Yes (finished client sites & MP4s, zero attribution) | No (cannot redistribute raw ZIPs / prompt packs) |
