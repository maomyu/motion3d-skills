<div align="center">

# Motion3D Skills (`motion3d-skills`)

**Self-contained MIT Agent Skills (`< 500 KB`) for Three.js / WebGL2 3D websites and deterministic HTML-to-MP4 launch videos (`window.__KINO_RENDER__.seek(t)` + FFmpeg)—with zero-install Remote MCP (`https://mcp.motion3d.dev/mcp`), `CLAUDE.md` / `AGENTS.md`, instant `npm run dev` local preview, and live access to 46 free MIT assets, 2 free browser 3D tools & all 382 studio blueprints via [`motion3d-mcp@1.3.0`](https://github.com/maomyu/motion3d-mcp).**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0ea5e9.svg)](https://mcp.motion3d.dev/)
[![Offline Ready](https://img.shields.io/badge/Offline_Starters-4_Self--Contained-2563eb.svg)](#what-ships-inside-this-repo)
[![Free Commercial Assets](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%20Live&label=Free%20MIT%20Assets&color=16a34a)](#free-3d--webgl-starter-pack-9-mit-works)
[![Live MCP Catalog](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.all_total&suffix=%20Assets&label=Live%20MCP%20Catalog&color=7c3aed)](https://motion3d.dev/)
[![Road to 50+50](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%2F100%20Unlocked&label=Road%20to%2050%2B50&color=ea580c)](#road-to-5050-community-unlock-tracker)

Built for **Claude Code · Cursor · ChatGPT · OpenAI Codex · Antigravity · OpenClaw · Windsurf · Cline**

[Watch 1080p 60fps Film (With Sound)](https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4) · [Remote MCP](https://mcp.motion3d.dev/) · [3D Websites](https://motion3d.dev/templates/) · [Shaders & 3D](https://motion3d.dev/scenes-shaders/) · [Video Skills](https://motion3d.dev/skills/) · [Browser Tools](https://motion3d.dev/tools/) · [中文速览](#中文速览)

</div>

---

## Watch the 20s 1080p 60fps Launch Film (With Sound) — Judge Before Installing

Rendered 100% deterministically with Motion3D's frame-exact HTML + FFmpeg pipeline (`1920×1080 @ 60fps`, studio music + frame-locked tactile foley SFX, `-14.2 LUFS` broadcast loudness):

<p align="center">
  <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4">
    <img src="assets/launch-film-poster.jpg" width="840" alt="Motion3D Skills 20-second 1080p 60fps Launch Film with Sound — Click to watch or download MP4" />
  </a><br />
  <sub>
    ▶ <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4"><b>Download / Watch Full 20s 1080p 60fps MP4 with Audio (13 MB · GitHub Release v2.1.0)</b></a> ·
    Includes <a href="CLAUDE.md"><code>CLAUDE.md</code></a> &amp; <a href="AGENTS.md"><code>AGENTS.md</code></a> ·
    Zero-dependency <a href="#instant-local-preview-zero-npm-install"><code>npm run dev</code></a> starter gallery
  </sub>
</p>

---

## Visual Showcase — Self-Contained Offline Starters (MIT)

<table>
  <tr>
    <td align="center" width="25%">
      <a href="skills/code-diff-devtool-launch/SKILL.md">
        <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="220" alt="Code Diff Devtool Launch — 16:9 HTML-to-MP4 Video Skill" />
      </a><br />
      <b>code-diff-devtool-launch</b><br />
      <sub>16:9 · 20s · Offline HTML + MP4 Renderer</sub>
    </td>
    <td align="center" width="25%">
      <a href="skills/vertical-velocity-sting/SKILL.md">
        <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="220" alt="Vertical Velocity Sting — 9:16 Social UI Video Skill" />
      </a><br />
      <b>vertical-velocity-sting</b><br />
      <sub>9:16 · 12s · Offline HTML + MP4 Renderer</sub>
    </td>
    <td align="center" width="25%">
      <a href="skills/dither-tide-shader/SKILL.md">
        <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="220" alt="Dither Tide — 60fps WebGL2 Bayer Ordered-Dither Fluid Shader" />
      </a><br />
      <b>dither-tide-shader</b><br />
      <sub>WebGL2 · 60fps · Complete 8-File Source</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://motion3d.dev/works/stratum-echo/">
        <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="220" alt="Stratum Echo — Free Three.js Bathymetric 3D Hero" />
      </a><br />
      <b>motion3d (Router v2)</b><br />
      <sub>46 Free MIT + 2 Tools + 382 Live MCP</sub>
    </td>
  </tr>
</table>

---

## Quickstart (3 Ways to Connect)

```bash
# Option A — Install all 4 self-contained MIT skills into Claude Code / Cursor / Codex
npx skills add maomyu/motion3d-skills

# Or install any single skill offline:
npx skills add maomyu/motion3d-skills --skill code-diff-devtool-launch
npx skills add maomyu/motion3d-skills --skill vertical-velocity-sting
npx skills add maomyu/motion3d-skills --skill dither-tide-shader

# Option B — Zero-install Remote Streamable HTTP MCP (ChatGPT, Claude Code, Cursor, Codex)
# No Node package or API key required for all 46 permanently free MIT assets:
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp

# Option C — Local stdio MCP (auto-extracts ZIPs straight into your project folder)
claude mcp add motion3d -- npx -y motion3d-mcp
```

### Instant Local Preview (Zero `npm install`)

Inspect all bundled WebGL2 & deterministic HTML-to-MP4 starters locally in under 1 second (Node 18+, zero dependencies):

```bash
git clone https://github.com/maomyu/motion3d-skills.git
cd motion3d-skills
npm run dev
# Opens http://127.0.0.1:3000 -> /dither-tide/ · /code-diff-launch/ · /vertical-velocity/
```

**Zero-MCP Alternative for All 9 Free 3D/WebGL Blocks (Shadcn CLI — React/Next.js + Static):**

```bash
# Requires components.json: installs an importable React component (components/<slug>.tsx)
# plus standalone static source in public/motion3d/<slug>/ (native WebGL2 <canvas> for dither-tide)
npx shadcn@latest add https://motion3d.dev/r/dither-tide.json
```

---

## Deterministic `seek(t)` HTML-to-MP4 Render Engine (After Effects Alternative)

Unlike flaky real-time browser screen recorders that drop frames on busy CPUs, every Motion3D Video Skill implements a pure deterministic clock contract on `window.__KINO_RENDER__.seek(t)`:

```js
window.__KINO_RENDER__ = {
  width: 1920,
  height: 1080,
  fps: 60,
  duration: 20.0,
  seek(t) { /* pure frame-exact draw for timestamp t in seconds */ }
};
```

- **Zero-Python Node 22+ Renderer (`scripts/render_video.mjs`)**: Connects directly to your local Chrome/Chromium/Edge via native WebSocket Chrome DevTools Protocol (CDP) and pipes lossless PNG frames straight into FFmpeg — **zero `npm install`, zero Python, `$0/render`**. (A Python Playwright fallback `scripts/render_video.py` is also bundled in every video skill.)
- **3-Second Visual QA Contact Sheet**: Inspect a 3×2 storyboard sheet before exporting full 1080p MP4:
  ```bash
  node skills/code-diff-devtool-launch/scripts/render_video.mjs \
    skills/code-diff-devtool-launch/references/starter-template.html \
    --config brand.json --qa-sheet out/qa.png
  ```
- **Reproducible 1080p MP4 Export**: Commit your `brand.json`, HTML template, fonts, and audio to Git for frame-reproducible product launches:
  ```bash
  node skills/code-diff-devtool-launch/scripts/render_video.mjs \
    skills/code-diff-devtool-launch/references/starter-template.html \
    --config brand.json --out out/launch-1080p.mp4
  ```

*(Using Cursor, Codex, DeepSeek Cherry Studio, Windsurf, Antigravity, or Cline? Grab the 5-line config at [motion3d.dev/mcp](https://motion3d.dev/mcp/).)*

### Example Prompts After Installing

- *"Use `code-diff-devtool-launch` to render a 20s 1080p launch video for our Rust CLI with a custom diff and `npx` install command."*
- *"Use `vertical-velocity-sting` to produce a 12s 9:16 Reels promo for our SaaS metrics in the `obsidian-volt` palette."*
- *"Use `dither-tide-shader` to build a 60fps interactive WebGL2 hero background for our dark AI landing page."*
- *"Search Motion3D via MCP with `pillar='websites'`, `industry='automotive-hardware'`, and `capability='scroll-choreography'` and show the top 3 live previews."*

---

## What Ships Inside This Repo

Every skill directory is **100% self-contained**—installing any single skill with `--skill <name>` includes its own runnable HTML starter or WebGL/React source and dual-runtime local renderers (`scripts/render_video.mjs` for zero-Python Node 22+ & Chrome CDP, plus `scripts/render_video.py`), with zero broken cross-directory paths:

| Skill Directory | Role | Format / Taxonomy v2 Placement | Self-Contained Offline? |
|---|---|---|---|
| [`skills/motion3d`](skills/motion3d/SKILL.md) | **Master Router Skill (v2)** + 46-asset index ([`catalog-index.json`](skills/motion3d/references/catalog-index.json)) + zero-MCP CLI ([`motion3d_cli.mjs`](skills/motion3d/scripts/motion3d_cli.mjs)) + render protocol ([`render-protocol.md`](skills/motion3d/references/render-protocol.md)) | Routes all `5+1` Pillars across 46 Free MIT + 2 Browser Tools + 382 live assets (MCP or zero-MCP CLI) | Yes |
| [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) | **Starter #1** — Architectural developer-tool & CLI launch film | `video-skills` / `commercial` / `ui-demo` · `16:9` · `20s` · `starter-template.html` + `render_video.mjs` / `render_video.py` | Yes |
| [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) | **Starter #2** — High-key vertical UI motion sting for Reels/Shorts | `video-skills` / `commercial` / `social-short` · `9:16` · `12s` · `starter-template.html` + `render_video.mjs` / `render_video.py` | Yes |
| [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) | **Starter #3** — 4-color 4×4 Bayer ordered-dither fluid shader | `scenes-shaders` / `webgl-shader` · `WebGL2 / GLSL` · `60fps` · 8-file vanilla source (`references/demo/`) + native React component (`references/react/DitherTideCanvas.tsx`) | Yes |

---

## Taxonomy v2 (`5 + 1` Pillars) & Live MCP Filters

Motion3D organizes **382 verified assets** (**86** 3D works [9 Free MIT] + **296** Video Skills [37 Free MIT, 12.50%] = **46 Free MIT**) plus **2 free zero-login browser 3D tools** into **5 + 1 clear Pillars** and orthogonal facets:

| Pillar | Live Hub | Live Count | Subcategories & Breakdown |
|---|---|---:|---|
| **Websites** (`websites`) | [motion3d.dev/templates](https://motion3d.dev/templates/) | **26** | `full-website` (7) · `ecommerce-store` (11) · `portfolio-studio` (3) · `scroll-film` (5) |
| **Sections** (`sections`) | [motion3d.dev/sections](https://motion3d.dev/sections/) | **27** | `hero-section` (14) · `scroll-section` (4) · `product-stage` (7) · `interactive-footer` (2) |
| **Components** (`components`) | [motion3d.dev/components](https://motion3d.dev/components/) | **15** | `3d-ui` (4) · `micro-interaction` (3) · `navigation-layout` (2) · `data-hud` (6) |
| **Shaders & 3D** (`scenes-shaders`) | [motion3d.dev/scenes-shaders](https://motion3d.dev/scenes-shaders/) | **18** | `3d-scene` (5) · `webgl-shader` (8) · `ambient-background` (5) |
| **Video Skills** (`video-skills`) | [motion3d.dev/skills](https://motion3d.dev/skills/) | **296** | **`commercial` (195)**: `launch-film` (51), `ui-demo` (49), `brand-ident` (30), `social-short` (31)<br>**`editorial-craft` (101)**: `explainer` (37), `motion-craft` (30), `shot-pack` (18) |
| **Assets & Tools** (`assets-tools`) | [motion3d.dev/tools](https://motion3d.dev/tools/) | **2** | Free zero-login browser tools: [WebGL Hero Generator](https://motion3d.dev/tools/webgl-hero-generator/) · [3D Showcase Mockup](https://motion3d.dev/tools/3d-showcase-mockup/) |

### Orthogonal Facets & `motion3d-mcp@1.2.0` Search Parameters
- **8 Pure Business Industries (`industry`)**: `ai-tech` (16) · `saas-fintech` (8) · `ecommerce-dtc` (6) · `luxury-fashion` (9) · `studio-portfolio` (12) · `architecture-travel` (12) · `automotive-hardware` (10) · `culture-food-media` (13).
- **6 Orthogonal Capabilities (`capability`)**: `3d-object` (46) · `scroll-choreography` (25) · `cursor-physics` (70) · `configurator-cart` (13) · `live-controller` (14) · `audio-reactive` (23).
- **Normalized 3-Tier Difficulty (`difficulty`)**: `beginner` · `intermediate` · `advanced` (uniform across all 86 works and 296 video skills).
- **Live MCP Queries**:
  - `search_motion3d_works(query=..., pillar=..., category=..., industry=..., capability=..., tier="all", limit=12)`
  - `search_motion3d_skills(query=..., skill_group=..., category=..., aspect_ratio=..., access="all", limit=15)`

---

## Free 3D & WebGL Starter Pack (9 MIT Works)

All **9 permanently free 3D/WebGL works** run live at 60fps in your browser and install anonymously via **Shadcn CLI** or **`motion3d-mcp`**:

| Preview | Asset & Stack | Pillar / Subcategory | Live Demo & 1-Line Install |
|---|---|---|---|
| <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="180" alt="Stratum Echo" /> | **Stratum — Abyssal 3D Bathymetric Crystal Hero**<br>`Three.js` · `WebGL / GLSL` · Dark · `intermediate` | **Sections** / `hero-section`<br>`ai-tech` · `3d-object` | [Live 60fps](https://motion3d.dev/preview/stratum-echo/index.html) · [Details](https://motion3d.dev/works/stratum-echo/)<br>`npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json` |
| <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="180" alt="Dither Tide" /> | **Dither Tide — 4-Color Ordered Dither Fluid Shader** *(Bundled)*<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `webgl-shader`<br>`studio-portfolio` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/dither-tide/index.html) · [Details](https://motion3d.dev/works/dither-tide/)<br>`npx shadcn@latest add https://motion3d.dev/r/dither-tide.json` |
| <img src="https://motion3d.dev/media/halftone-swell/cover.webp" width="180" alt="Halftone Swell" /> | **Swell Optics — Halftone Swell 45° Fluid WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Light · `beginner` | **Shaders & 3D** / `webgl-shader`<br>`studio-portfolio` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/halftone-swell/index.html) · [Details](https://motion3d.dev/works/halftone-swell/)<br>`npx shadcn@latest add https://motion3d.dev/r/halftone-swell.json` |
| <img src="https://motion3d.dev/media/pelagic-glass/cover.webp" width="180" alt="Pelagic Glass" /> | **Pelagic Glass — Subsurface Caustics WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`architecture-travel` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/pelagic-glass/index.html) · [Details](https://motion3d.dev/works/pelagic-glass/)<br>`npx shadcn@latest add https://motion3d.dev/r/pelagic-glass.json` |
| <img src="https://motion3d.dev/media/noctis-loom/cover.webp" width="180" alt="Noctis Loom" /> | **Noctis Loom — Harmonic Silk Ribbon WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`luxury-fashion` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/noctis-loom/index.html) · [Details](https://motion3d.dev/works/noctis-loom/)<br>`npx shadcn@latest add https://motion3d.dev/r/noctis-loom.json` |
| <img src="https://motion3d.dev/media/nocturne-veil/cover.webp" width="180" alt="Nocturne Veil" /> | **Nocturne Veil — 35mm Film-Grain Aurora Mesh Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`studio-portfolio` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/nocturne-veil/index.html) · [Details](https://motion3d.dev/works/nocturne-veil/)<br>`npx shadcn@latest add https://motion3d.dev/r/nocturne-veil.json` |
| <img src="https://motion3d.dev/media/solaia-louvre/cover.webp" width="180" alt="Solaia Louvre" /> | **Solaia — Architectural Louvre Dimmer**<br>`WebGL / GLSL` · `HTML5` · Light · `intermediate` | **Components** / `micro-interaction`<br>`architecture-travel` · `audio-reactive` | [Live 60fps](https://motion3d.dev/preview/solaia-louvre/index.html) · [Details](https://motion3d.dev/works/solaia-louvre/)<br>`npx shadcn@latest add https://motion3d.dev/r/solaia-louvre.json` |
| <img src="https://motion3d.dev/media/cairn-seal/cover.webp" width="180" alt="Cairn Seal" /> | **Cairn — Tactile Celadon Vault Seal Pill**<br>`Vanilla JS / CSS3` · `HTML5` · Light · `beginner` | **Components** / `micro-interaction`<br>`saas-fintech` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/cairn-seal/index.html) · [Details](https://motion3d.dev/works/cairn-seal/)<br>`npx shadcn@latest add https://motion3d.dev/r/cairn-seal.json` |
| <img src="https://motion3d.dev/media/maren-desk/cover.webp" width="180" alt="Maren Desk" /> | **Maren — Architectural Practice Treasury Desk**<br>`Vanilla JS / CSS3` · `HTML5` · Light · `beginner` | **Components** / `data-hud`<br>`saas-fintech` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/maren-desk/index.html) · [Details](https://motion3d.dev/works/maren-desk/)<br>`npx shadcn@latest add https://motion3d.dev/r/maren-desk.json` |

---

## Featured Free Visual Video Skills (9 of 37 MIT Skills)

All **37 permanently free Visual Video Skills** (indexed in [`catalog-index.json`](skills/motion3d/references/catalog-index.json) and browsable at [motion3d.dev/skills/free](https://motion3d.dev/skills/free/)) ship with `SKILL.md`, `shot-grammar.md`, 3 palettes, deterministic HTML5 templates, and local 1080p MP4 rendering via anonymous `motion3d-mcp@1.2.0`:

| Preview | Skill Name | Group / Category | Spec & Difficulty | Link & MCP Slug |
|---|---|---|---|---|
| <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="160" alt="Code Diff Devtool Launch" /> | **Code Diff Devtool Launch** *(Bundled Offline)* | `commercial` / `ui-demo` | `16:9` · `20s` · `intermediate` | [Docs](https://motion3d.dev/skills/code-diff-devtool-launch/) · `code-diff-devtool-launch` |
| <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="160" alt="Vertical Velocity Sting" /> | **Vertical Velocity Sting** *(Bundled Offline)* | `commercial` / `social-short` | `9:16` · `12s` · `intermediate` | [Docs](https://motion3d.dev/skills/vertical-velocity-sting/) · `vertical-velocity-sting` |
| <img src="https://motion3d.dev/media/skills/turbine-cutaway-exploded-view/cover.webp" width="160" alt="3D Turbine Cutaway" /> | **3D Turbine Cutaway & Exploded Hardware** | `commercial` / `launch-film` | `16:9` · `18s` · `advanced` | [Docs](https://motion3d.dev/skills/turbine-cutaway-exploded-view/) · `turbine-cutaway-exploded-view` |
| <img src="https://motion3d.dev/media/skills/acoustic-waveform-reveal/cover.webp" width="160" alt="Acoustic Waveform Reveal" /> | **Acoustic Waveform Reveal** | `commercial` / `brand-ident` | `16:9` · `20s` · `beginner` | [Docs](https://motion3d.dev/skills/acoustic-waveform-reveal/) · `acoustic-waveform-reveal` |
| <img src="https://motion3d.dev/media/skills/satellite-trilateration-explainer/cover.webp" width="160" alt="Satellite Trilateration" /> | **Satellite Atomic Clock & Trilateration Explainer** | `editorial-craft` / `explainer` | `16:9` · `15s` · `intermediate` | [Docs](https://motion3d.dev/skills/satellite-trilateration-explainer/) · `satellite-trilateration-explainer` |
| <img src="https://motion3d.dev/media/skills/voxel-terrain-galaxy-reel/cover.webp" width="160" alt="Voxel Terrain Galaxy" /> | **3D Voxel Terrain Wave & Particle Galaxy** | `editorial-craft` / `motion-craft` | `16:9` · `15s` · `advanced` | [Docs](https://motion3d.dev/skills/voxel-terrain-galaxy-reel/) · `voxel-terrain-galaxy-reel` |
| <img src="https://motion3d.dev/media/skills/liquid-mercury-logo-reveal/cover.webp" width="160" alt="Liquid Mercury Logo Reveal" /> | **Liquid Mercury Logo Reveal** | `commercial` / `brand-ident` | `16:9` · `8s` · `intermediate` | [Docs](https://motion3d.dev/skills/liquid-mercury-logo-reveal/) · `liquid-mercury-logo-reveal` |
| <img src="https://motion3d.dev/media/skills/launch-prompt-command-pack/cover.webp" width="160" alt="Launch Prompt Command Pack" /> | **Launch Prompt & Command Shot Pack** | `editorial-craft` / `shot-pack` | `16:9` · `18s` · `beginner` | [Docs](https://motion3d.dev/skills/launch-prompt-command-pack/) · `launch-prompt-command-pack` |

---

## Road to 50+50 Community Unlock Tracker

Every GitHub Star unlocks more permanently free MIT commercial 3D works and Visual Video Skills as the studio catalog scales:

```text
Progress: [█████████░░░░░░░░░░░] 46 / 100 Free MIT Assets Unlocked (46%)
          └─ Live Now: 9 Free 3D Works + 37 Free Video Skills (12.0% of 382 verified assets · 12.50% of 296 skills) + 2 Free Browser Tools
```

| Milestone | Target | Free 3D Works | Free Video Skills | Total Free (MIT) | Status |
|---|---|---:|---:|---:|---|
| **Wave 8 (Live Now)** | Current Baseline (`86 + 296 = 382` live + `2` tools) | **9** | **37** | **46** | **Live** |
| **Milestone 1** | `300 ★` & `120 + 280` catalog | **15** | **37** | **52** | Upcoming |
| **Milestone 2** | `1,000 ★` & `200 + 320` catalog | **25** | **45** | **70** | Planned |
| **Milestone 3** | `2,500 ★` & `350 + 350` catalog | **50** | **50** | **100** | Goal |

Vote on which works and skills unlock next in the pinned [Road to 50+50 Unlock Vote](https://github.com/maomyu/awesome-3d-ai-websites/issues) thread.

---

## Architecture & Routing Flow

```text
User Prompt ("Build a 3D shader hero" / "Render a 9:16 launch sting")
       │
       ▼
[Step 1] Taxonomy v2 Pillar Classification
         ├── Track A (3D Web): Websites | Sections | Components | Shaders & 3D
         ├── Track B (Video):  Video Skills (commercial | editorial-craft)
         └── Track C (Tools):  Browser 3D Generators (/tools/)
       │
       ▼
[Step 2] Match local catalog-index.json (46 Free MIT Assets + 2 Free Browser Tools)
       │
       ├──► Match in 3 Bundled Starters? ──► Run immediately 100% offline (zero network calls)
       ├──► Match in 46 Free MIT Assets? ──► Anonymous motion3d-mcp install OR Shadcn CLI
       └──► Need deeper Pro catalog?     ──► Query all 382 live assets via motion3d-mcp@1.2.0
                                             (pillar / category / industry / capability / skill_group)
```

---

## License & Commercial Client Handoff

| Tier | License | Edit & Self-Host | Paid Client Repo Handoff | Resell Raw Templates |
|---|---|---|---|---|
| **This Repo & All 46 Free Starter Assets** (9 3D/WebGL + 37 Video Skills) | **[MIT License](LICENSE)** | Yes (unlimited) | Yes (zero attribution) | Permitted under MIT notices |
| **Full Pro Catalog** (86 3D Works & 296 Video Skills) | **[Motion3D Commercial License](https://motion3d.dev/licensing/)** | Yes (unlimited) | Yes (finished client sites & MP4s, zero attribution) | No (cannot redistribute raw ZIPs / prompt packs) |

---

## 中文速览

**`motion3d-skills`** 是 [Motion3D](https://motion3d.dev/zh/) 开源的轻量级 AI Agent 技能包（`< 500 KB`），内置 [`CLAUDE.md`](CLAUDE.md)、[`AGENTS.md`](AGENTS.md)、免依赖本地预览（`git clone && npm run dev`）及 20 秒 1080p 60fps 带配乐成品示范片，全面适配 **Claude Code、Cursor、ChatGPT、Codex、Antigravity、OpenClaw**：

- **零安装远程 MCP（推荐）**：直接接入 **`https://mcp.motion3d.dev/mcp`**（Streamable HTTP，ChatGPT / Claude Code / Cursor 均可免安装直连，46 套 MIT 免费资产零 Key 可用）；本地自动解压仍支持 `claude mcp add motion3d -- npx -y motion3d-mcp`（`motion3d-mcp@1.3.0`）。
- **确定性 `seek(t)` 帧级视频渲染**：内置零 Python 依赖的 `render_video.mjs`（Node 22+ 原生 Chrome CDP + FFmpeg）与 Python Playwright 备选脚本，支持 `--qa-sheet` 3 秒预览分镜图后零成本本地渲染 1080p MP4。
- **5 + 1 清晰支柱与正交检索**：覆盖 **3D 整站（26）** · **首屏与区块（27）** · **交互组件（15）** · **场景与着色器（18）** · **视频 Skills（296：商业营销 195 + 内容与镜头 101）** · **在线 3D 工具（2 款免费免登录浏览器工具）**。
- **一行安装或本地运行**：
  ```bash
  npx skills add maomyu/motion3d-skills
  claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
  ```
- **免费优先 + 全库 382 套实时检索**：本地直接提供 **46 套永久免费 MIT 商用资产**（9 套 3D/WebGL 源码 + 37 套 HTML-to-MP4 视频技能，免费率 12.50%，支持付费客户项目交付且免署名），需要更多整站或定制发布片时经 Remote MCP / `motion3d-mcp@1.3.0` 实时检索全库 382 套作品。
