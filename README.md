<div align="center">

**English** · [简体中文](README.zh-CN.md)

# Motion3D Skills (`motion3d-skills`)

**Let your AI assistant build 60fps 3D landing pages and render 1080p product launch MP4 videos from plain English or Chinese — no 3D coding, no After Effects, and no API key required for 49 permanently free MIT templates + 4 MIT design & 3D craft skills.**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0ea5e9.svg)](https://mcp.motion3d.dev/)
[![Offline Ready](https://img.shields.io/badge/Offline_Skills-8_Self--Contained-2563eb.svg)](#what-ships-inside-this-repo)
[![Free Commercial Assets](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%20Live&label=Free%20MIT%20Assets&color=16a34a)](#whats-free-mit-vs-full-catalog-395-live-assets)
[![Live MCP Catalog](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.all_total&suffix=%20Assets&label=Live%20MCP%20Catalog&color=7c3aed)](https://motion3d.dev/)
[![Road to 50+50](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%2F100%20Unlocked&label=Road%20to%2050%2B50&color=ea580c)](#road-to-5050-community-unlock-tracker)

Works with **Claude Code · Cursor · ChatGPT · OpenAI Codex · Antigravity · DeepSeek (Cherry Studio / Harness) · Trae · Windsurf · Cline**

[Watch 20s 1080p 60fps Film](https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4) · [简体中文新手指南](README.zh-CN.md) · [Free MIT Gallery](https://motion3d.dev/free/) · [3D E-Commerce Hub](https://motion3d.dev/ecommerce/) · [2026 Benchmark](https://motion3d.dev/benchmarks/3d-ecommerce-performance-2026/) · [304 Video Skills](https://motion3d.dev/skills/) · [4 MIT Design Skills](https://motion3d.dev/assets/agent-skills/) · [7 Browser 3D Tools](https://motion3d.dev/tools/) · [MCP Setup](https://motion3d.dev/mcp/)

</div>

---

## What You Can Make in 2 Minutes (Zero Experience Needed)

1. **Interactive 3D website heroes & WebGL2 fluid backgrounds** — drop straight into HTML, React, or Next.js with zero external CDN dependencies.
2. **1080p 16:9 launch films & 9:16 Reels/TikTok/Shorts videos** — edit copy and colors with your AI assistant, preview a 6-frame storyboard in ~3 seconds, then render frame-exact MP4 locally for `$0`.
3. **49 permanently free MIT templates + 4 MIT design & 3D craft skills + 7 free browser 3D tools** — commercial use allowed, client handoff allowed, no login and no API key required.

<p align="center">
  <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4">
    <img src="assets/launch-film-poster.jpg" width="840" alt="Motion3D Skills 20-second 1080p 60fps Launch Film with Sound — Click to watch or download MP4" />
  </a><br />
  <sub>
    ▶ <a href="https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4"><b>Watch / Download 20s 1080p 60fps Showcase Film with Sound (13 MB · GitHub Release)</b></a> ·
    Includes <a href="CLAUDE.md"><code>CLAUDE.md</code></a> &amp; <a href="AGENTS.md"><code>AGENTS.md</code></a> ·
    Zero-dependency <a href="#try-the-offline-starters-in-10-seconds"><code>npm run dev</code></a> local gallery
  </sub>
</p>

<table>
  <tr>
    <td align="center" width="25%">
      <a href="skills/code-diff-devtool-launch/SKILL.md">
        <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="220" alt="Code Diff Devtool Launch — 16:9 HTML-to-MP4 Video Skill" />
      </a><br />
      <b>code-diff-devtool-launch</b><br />
      <sub>16:9 · 20s · Free Offline MP4 Starter</sub>
    </td>
    <td align="center" width="25%">
      <a href="skills/vertical-velocity-sting/SKILL.md">
        <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="220" alt="Vertical Velocity Sting — 9:16 Social UI Video Skill" />
      </a><br />
      <b>vertical-velocity-sting</b><br />
      <sub>9:16 · 12s · Free Offline MP4 Starter</sub>
    </td>
    <td align="center" width="25%">
      <a href="skills/dither-tide-shader/SKILL.md">
        <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="220" alt="Dither Tide — 60fps WebGL2 Bayer Ordered-Dither Fluid Shader" />
      </a><br />
      <b>dither-tide-shader</b><br />
      <sub>WebGL2 · 60fps · Native React + Vanilla</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://motion3d.dev/works/stratum-echo/">
        <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="220" alt="Stratum Echo — Free Three.js Bathymetric 3D Hero" />
      </a><br />
      <b>motion3d (Router)</b><br />
      <sub>49 Free MIT + 4 Craft Skills + 395 Live</sub>
    </td>
  </tr>
</table>

---

## Step 1 — Connect to Your AI Tool (Pick 1 Row · No API Key Needed)

| Your AI Tool | Recommended Setup (Free · Zero Key) | Auto-Extracts Files Into Your Folder? |
|---|---|---|
| **Claude Code / Cursor / Codex / Antigravity / Cherry Studio / Trae** | **Skills Pack** (`npx skills add maomyu/motion3d-skills`) **or Local MCP** (`npx -y motion3d-mcp`) | **Yes** — downloads & extracts directly into your project |
| **DeepSeek Harness (`dsh`) or any agent without MCP** | **Skills Pack**: `npx skills add maomyu/motion3d-skills` (uses built-in zero-MCP `motion3d_cli.mjs`) | **Yes** — built-in Node CLI searches & installs directly |
| **ChatGPT Web (Remote MCP only)** | Connect Remote URL: `https://mcp.motion3d.dev/mcp` | **Browse & download links only** (cannot write to your disk) |

### Copy-Paste Setup Commands (Zero API Key)

```bash
# Option 1 — Install all 8 offline MIT skills (router + 3 starters + 4 design/3D craft skills)
npx skills add maomyu/motion3d-skills

# Option 2 — Local stdio MCP in Claude Code (auto-extracts any of the 49 free MIT assets straight to disk)
claude mcp add motion3d -- npx -y motion3d-mcp

# Option 3 — Zero-install Remote HTTP MCP (ChatGPT Web, or quick catalog browsing)
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
```

Using **Cursor, Cherry Studio (DeepSeek), Trae, Windsurf, or Antigravity**? Open **Settings → MCP → Add / Import JSON** and paste these 7 lines as-is (no API key needed):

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

<details>
<summary>🔓 Have a Motion3D Pro / Lifetime account and want to unlock all 395 assets? Click to add your API key</summary>

1. Sign in at [motion3d.dev](https://motion3d.dev) → Account avatar → **API Token (MCP / CLI)** → **Generate API Token**.
2. Add `"env": { "MOTION3D_API_KEY": "m3d_your_token_here" }` inside the `"motion3d"` block above, or run:
   ```bash
   claude mcp add motion3d -e MOTION3D_API_KEY=m3d_your_token_here -- npx -y motion3d-mcp
   ```
</details>

---

## Step 2 — Copy-Paste a Plain-Language Prompt (Swap Your Product Name)

You do **not** need to memorize any flags, slugs, or taxonomy names. Just talk normally to your AI assistant:

- **Build a 3D landing hero:**
  > *"Use motion3d to pick a free commercial dark 3D hero for my AI product 'NebulaGrid', install it into `./hero`, customize the title and copy for us, and tell me how to preview it locally."*
- **Make a 9:16 Reels / TikTok / Shorts promo video:**
  > *"Use motion3d to make a 9:16 dark neon promo video for my productivity app 'LightYear'. Generate a 6-frame preview sheet `./out/qa.png` first so I can check it, then export `./out/promo.mp4`."*
- **Add a WebGL2 fluid background to React / Next.js:**
  > *"Use motion3d to add a free interactive fluid shader React component (`dither-tide`) into my Next.js App Router homepage with zero extra npm dependencies."*
- **Find a 16:9 hardware / explainer video:**
  > *"Use motion3d to find a free 16:9 3D hardware cutaway video skill for our open-source sensor 'AeroCore X1', install it into `./aerocore-skill`, customize it, and render `./out/qa.png`."*

---

## Step 3 — Prerequisites & 30-Second Self-Check (Mac & Windows)

Only install what you actually need:

- **For 3D websites / React shaders only:** **Node.js 18+** (that's it — zero extra packages).
- **For rendering 1080p MP4 videos locally (zero Python needed):** **Google Chrome / Edge + Node.js 22+ + FFmpeg**.
  ```bash
  # macOS — install FFmpeg
  brew install ffmpeg

  # Windows (PowerShell) — install FFmpeg
  winget install Gyan.FFmpeg
  ```
- **Run the 30-second environment check** (tells you exactly what is ready and gives 1-line fixes if anything is missing):
  ```bash
  npm run doctor
  ```

### Try the Offline Starters in 10 Seconds

```bash
git clone https://github.com/maomyu/motion3d-skills.git && cd motion3d-skills && npm run dev
```

Open `http://127.0.0.1:3000` to live-preview `dither-tide`, `code-diff-devtool-launch`, and `vertical-velocity-sting` with zero `npm install`.

### Preview Any Downloaded 3D Website Without Blank Screens

> **Important:** Do **not** double-click `index.html` in Finder / Explorer — browsers block ES Modules (`Three.js`) over `file://`, showing a blank screen. Start a 1-second local server instead:

```bash
# Built-in zero-dependency preview server (no Python required)
node skills/motion3d/scripts/motion3d_cli.mjs preview ./hero

# Or use npx serve
npx serve ./hero
```

### Render a 3-Second Preview Sheet & 1080p MP4 (Single-Line Commands for Mac & Windows)

```bash
# 1. Generate a fast 6-frame visual QA sheet (~3–8 seconds)
node skills/code-diff-devtool-launch/scripts/render_video.mjs skills/code-diff-devtool-launch/references/starter-template.html --config brand.json --qa-sheet out/qa.png

# 2. Export frame-exact 1080p MP4 (< 2 minutes)
node skills/code-diff-devtool-launch/scripts/render_video.mjs skills/code-diff-devtool-launch/references/starter-template.html --config brand.json --out out/launch-1080p.mp4
```

> **About Audio:** Local MP4 exports are **silent visual masters by default** so you can drop trending music directly in TikTok / Reels / CapCut without copyright strikes. Every video skill includes a frame-timed SFX cue sheet inside its `SKILL.md` if you want to mix custom sound.

**Official `@motion3d` Shadcn Registry Alternative (All 9 Free 3D/WebGL Blocks for React/Next.js):**

```bash
# Official Shadcn registry namespace (listed in ui.shadcn.com/r/registries.json)
npx shadcn@latest add @motion3d/dither-tide

# Or direct manifest URL
npx shadcn@latest add https://motion3d.dev/r/dither-tide.json
```

---

## What's Free (MIT) vs Full Catalog (395 Live Assets)

Transparent breakdown so you always know what is free with zero login vs what requires a Pro token:

| Pillar | Free (MIT · Zero Key) | Full Live Catalog | What It Covers | Live Hub |
|---|---:|---:|---|---|
| **3D Websites** (`websites`) | **0** *(Pro only)* | **27** | `full-website` (7) · `ecommerce-store` (11) · `portfolio-studio` (3) · `scroll-film` (6) — *tip: combine free hero + shaders for `$0` sites* | [motion3d.dev/templates](https://motion3d.dev/templates/) |
| **Sections** (`sections`) | **1** | **29** | `hero-section` (16) · `scroll-section` (4) · `product-stage` (7) · `interactive-footer` (2) | [motion3d.dev/sections](https://motion3d.dev/sections/) |
| **Components** (`components`) | **3** | **15** | `3d-ui` (4) · `micro-interaction` (3) · `navigation-layout` (2) · `data-hud` (6) | [motion3d.dev/components](https://motion3d.dev/components/) |
| **Shaders & 3D** (`scenes-shaders`) | **5** | **20** | `3d-scene` (7) · `webgl-shader` (8) · `ambient-background` (5) | [motion3d.dev/scenes-shaders](https://motion3d.dev/scenes-shaders/) |
| **Video Skills** (`video-skills`) | **40** *(13.16%)* | **304** | **`commercial` (203)**: `launch-film` (61), `ui-demo` (61), `brand-ident` (38), `social-short` (43)<br>**`editorial-craft` (101)**: `explainer` (46), `motion-craft` (37), `shot-pack` (18) | [motion3d.dev/skills](https://motion3d.dev/skills/) |
| **Browser Tools & MIT Design Skills** (`assets-tools`) | **7 Tools + 4 Skills** *(100% Free)* | **11** | [GLB Viewer & Compressor](https://motion3d.dev/tools/glb-viewer-and-compressor/) · [3D Configurator Builder](https://motion3d.dev/tools/3d-product-configurator-builder/) · [Shopify & Next.js 3D Embed Generator](https://motion3d.dev/tools/shopify-3d-embed-generator/) · [3-Year TCO Calculator](https://motion3d.dev/tools/3d-ecommerce-tco-calculator/) · [WebGL Hero Generator](https://motion3d.dev/tools/webgl-hero-generator/) · [3D Showcase Mockup](https://motion3d.dev/tools/3d-showcase-mockup/) · [VFX Flipbook Generator](https://motion3d.dev/tools/vfx-flipbook-generator/) + 4 Free MIT Design & 3D Craft Skills | [motion3d.dev/tools](https://motion3d.dev/tools/) · [Agent Skills](https://motion3d.dev/assets/agent-skills/) |

**Totals:** **49 permanently free MIT commercial assets** (`9` 3D web works + `40` Video Skills) + **4 free MIT design & 3D craft skills** + **7 free browser 3D tools** out of **395 verified live assets** (`91` 3D works + `304` Video Skills) powered by [`motion3d-mcp@1.3.1`](https://github.com/maomyu/motion3d-mcp). Also see [3D E-Commerce Hub](https://motion3d.dev/ecommerce/) & [2026 Performance Benchmark](https://motion3d.dev/benchmarks/3d-ecommerce-performance-2026/).

---

## Free 3D & WebGL Starter Pack (9 MIT Works)

All **9 permanently free 3D/WebGL works** run live at 60fps in your browser and install anonymously via **Shadcn CLI**, **`motion3d-mcp@1.3.1`**, or **`motion3d_cli.mjs`**:

| Preview | Asset & Stack | Pillar / Subcategory | Live Demo & 1-Line Install |
|---|---|---|---|
| <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="180" alt="Stratum Echo" /> | **Stratum — Abyssal 3D Bathymetric Crystal Hero**<br>`Three.js` · `WebGL / GLSL` · Dark · `intermediate` | **Sections** / `hero-section`<br>`ai-tech` · `3d-object` | [Live 60fps](https://motion3d.dev/preview/stratum-echo/index.html) · [Details](https://motion3d.dev/works/stratum-echo/)<br>`npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json` |
| <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="180" alt="Dither Tide" /> | **Dither Tide — 4-Color Ordered Dither Fluid Shader** *(Bundled)*<br>`WebGL / GLSL` · `React` · Dark · `beginner` | **Shaders & 3D** / `webgl-shader`<br>`studio-portfolio` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/dither-tide/index.html) · [Details](https://motion3d.dev/works/dither-tide/)<br>`npx shadcn@latest add https://motion3d.dev/r/dither-tide.json` |
| <img src="https://motion3d.dev/media/halftone-swell/cover.webp" width="180" alt="Halftone Swell" /> | **Swell Optics — Halftone Swell 45° Fluid WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Light · `beginner` | **Shaders & 3D** / `webgl-shader`<br>`studio-portfolio` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/halftone-swell/index.html) · [Details](https://motion3d.dev/works/halftone-swell/)<br>`npx shadcn@latest add https://motion3d.dev/r/halftone-swell.json` |
| <img src="https://motion3d.dev/media/pelagic-glass/cover.webp" width="180" alt="Pelagic Glass" /> | **Pelagic Glass — Subsurface Caustics WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`architecture-travel` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/pelagic-glass/index.html) · [Details](https://motion3d.dev/works/pelagic-glass/)<br>`npx shadcn@latest add https://motion3d.dev/r/pelagic-glass.json` |
| <img src="https://motion3d.dev/media/noctis-loom/cover.webp" width="180" alt="Noctis Loom" /> | **Noctis Loom — Harmonic Silk Ribbon WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`luxury-fashion` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/noctis-loom/index.html) · [Details](https://motion3d.dev/works/noctis-loom/)<br>`npx shadcn@latest add https://motion3d.dev/r/noctis-loom.json` |
| <img src="https://motion3d.dev/media/nocturne-veil/cover.webp" width="180" alt="Nocturne Veil" /> | **Nocturne Veil — 35mm Film-Grain Aurora Mesh Shader**<br>`WebGL / GLSL` · `HTML5` · Dark · `beginner` | **Shaders & 3D** / `ambient-background`<br>`studio-portfolio` · `live-controller` | [Live 60fps](https://motion3d.dev/preview/nocturne-veil/index.html) · [Details](https://motion3d.dev/works/nocturne-veil/)<br>`npx shadcn@latest add https://motion3d.dev/r/nocturne-veil.json` |
| <img src="https://motion3d.dev/media/solaia-louvre/cover.webp" width="180" alt="Solaia Louvre" /> | **Solaia — Architectural Louvre Dimmer**<br>`WebGL / GLSL` · `HTML5` · Light · `intermediate` | **Components** / `micro-interaction`<br>`architecture-travel` · `audio-reactive` | [Live 60fps](https://motion3d.dev/preview/solaia-louvre/index.html) · [Details](https://motion3d.dev/works/solaia-louvre/)<br>`npx shadcn@latest add https://motion3d.dev/r/solaia-louvre.json` |
| <img src="https://motion3d.dev/media/cairn-seal/cover.webp" width="180" alt="Cairn Seal" /> | **Cairn — Tactile Celadon Vault Seal Pill**<br>`Vanilla JS / CSS3` · `HTML5` · Light · `beginner` | **Components** / `micro-interaction`<br>`saas-fintech` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/cairn-seal/index.html) · [Details](https://motion3d.dev/works/cairn-seal/)<br>`npx shadcn@latest add https://motion3d.dev/r/cairn-seal.json` |
| <img src="https://motion3d.dev/media/maren-desk/cover.webp" width="180" alt="Maren Desk" /> | **Maren — Architectural Practice Treasury Desk**<br>`Vanilla JS / CSS3` · `HTML5` · Light · `beginner` | **Components** / `data-hud`<br>`saas-fintech` · `cursor-physics` | [Live 60fps](https://motion3d.dev/preview/maren-desk/index.html) · [Details](https://motion3d.dev/works/maren-desk/)<br>`npx shadcn@latest add https://motion3d.dev/r/maren-desk.json` |

---

## Featured Free Visual Video Skills (11 of 40 MIT Skills)

All **40 permanently free Visual Video Skills** (indexed in [`catalog-index.json`](skills/motion3d/references/catalog-index.json) and browsable at [motion3d.dev/skills/free](https://motion3d.dev/skills/free/)) ship with `SKILL.md`, `shot-grammar.md`, 3 palettes, offline HTML5 templates, and both `render_video.mjs` (zero-Python Node 22+) and `render_video.py`:

| Preview | Skill Name | Group / Category | Spec & Difficulty | Link & Slug |
|---|---|---|---|---|
| <img src="https://motion3d.dev/media/skills/kinetic-orb-showreel-ident/cover.webp" width="160" alt="Kinetic Orb 7-Chapter Showreel Ident" /> | **Kinetic Orb 7-Chapter Showreel Ident** *(New MIT)* | `commercial` / `brand-ident` | `16:9` · `15s` · `advanced` | [Docs](https://motion3d.dev/skills/kinetic-orb-showreel-ident/) · `kinetic-orb-showreel-ident` |
| <img src="https://motion3d.dev/media/skills/vertical-3d-map-route-reel/cover.webp" width="160" alt="Vertical 3D Map Route Reel" /> | **Vertical 3D Map Route Reel** *(New MIT)* | `commercial` / `social-short` | `9:16` · `12s` · `intermediate` | [Docs](https://motion3d.dev/skills/vertical-3d-map-route-reel/) · `vertical-3d-map-route-reel` |
| <img src="https://motion3d.dev/media/skills/vertical-neon-growth-graph-reel/cover.webp" width="160" alt="Vertical Neon Growth Graph Reel" /> | **Vertical Neon Growth Graph Reel** *(New MIT)* | `commercial` / `social-short` | `9:16` · `10s` · `beginner` | [Docs](https://motion3d.dev/skills/vertical-neon-growth-graph-reel/) · `vertical-neon-growth-graph-reel` |
| <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="160" alt="Code Diff Devtool Launch" /> | **Code Diff Devtool Launch** *(Bundled Offline)* | `commercial` / `ui-demo` | `16:9` · `20s` · `intermediate` | [Docs](https://motion3d.dev/skills/code-diff-devtool-launch/) · `code-diff-devtool-launch` |
| <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="160" alt="Vertical Velocity Sting" /> | **Vertical Velocity Sting** *(Bundled Offline)* | `commercial` / `social-short` | `9:16` · `12s` · `intermediate` | [Docs](https://motion3d.dev/skills/vertical-velocity-sting/) · `vertical-velocity-sting` |
| <img src="https://motion3d.dev/media/skills/turbine-cutaway-exploded-view/cover.webp" width="160" alt="3D Turbine Cutaway" /> | **3D Turbine Cutaway & Exploded Hardware** | `commercial` / `launch-film` | `16:9` · `18s` · `advanced` | [Docs](https://motion3d.dev/skills/turbine-cutaway-exploded-view/) · `turbine-cutaway-exploded-view` |
| <img src="https://motion3d.dev/media/skills/acoustic-waveform-reveal/cover.webp" width="160" alt="Acoustic Waveform Reveal" /> | **Acoustic Waveform Reveal** | `commercial` / `brand-ident` | `16:9` · `20s` · `beginner` | [Docs](https://motion3d.dev/skills/acoustic-waveform-reveal/) · `acoustic-waveform-reveal` |
| <img src="https://motion3d.dev/media/skills/satellite-trilateration-explainer/cover.webp" width="160" alt="Satellite Trilateration" /> | **Satellite Atomic Clock & Trilateration Explainer** | `editorial-craft` / `explainer` | `16:9` · `15s` · `intermediate` | [Docs](https://motion3d.dev/skills/satellite-trilateration-explainer/) · `satellite-trilateration-explainer` |
| <img src="https://motion3d.dev/media/skills/voxel-terrain-galaxy-reel/cover.webp" width="160" alt="Voxel Terrain Galaxy" /> | **3D Voxel Terrain Wave & Particle Galaxy** | `editorial-craft` / `motion-craft` | `16:9` · `15s` · `advanced` | [Docs](https://motion3d.dev/skills/voxel-terrain-galaxy-reel/) · `voxel-terrain-galaxy-reel` |
| <img src="https://motion3d.dev/media/skills/liquid-mercury-logo-reveal/cover.webp" width="160" alt="Liquid Mercury Logo Reveal" /> | **Liquid Mercury Logo Reveal** | `commercial` / `brand-ident` | `16:9` · `8s` · `intermediate` | [Docs](https://motion3d.dev/skills/liquid-mercury-logo-reveal/) · `liquid-mercury-logo-reveal` |
| <img src="https://motion3d.dev/media/skills/launch-prompt-command-pack/cover.webp" width="160" alt="Launch Prompt Command Pack" /> | **Launch Prompt & Command Shot Pack** | `editorial-craft` / `shot-pack` | `16:9` · `18s` · `beginner` | [Docs](https://motion3d.dev/skills/launch-prompt-command-pack/) · `launch-prompt-command-pack` |

---

## Troubleshooting FAQ (4 Quick Fixes)

<details open>
<summary><b>1. Double-clicking <code>index.html</code> shows a blank or black screen?</b></summary>

Modern browsers block ES Modules (`Three.js`) when opened via `file://`. Start a local HTTP server instead:
```bash
node skills/motion3d/scripts/motion3d_cli.mjs preview ./hero
# or: npx serve ./hero
```
</details>

<details>
<summary><b>2. My exported MP4 video has no sound — is it broken?</b></summary>

No — local renders intentionally output a **silent high-bitrate visual master** so you can add platform music on TikTok/Reels/Shorts without copyright strikes. If you want sound effects, each video skill's `SKILL.md` includes a timestamped SFX cue sheet.
</details>

<details>
<summary><b>3. Video render says FFmpeg or WebSocket is missing?</b></summary>

Run `npm run doctor` (or `node skills/motion3d/scripts/render_video.mjs --check-env`). Zero-Python MP4 export needs **Node.js 22+**, **Chrome/Edge**, and **FFmpeg** (`brew install ffmpeg` on macOS, `winget install Gyan.FFmpeg` on Windows).
</details>

<details>
<summary><b>4. Why did a template ask for <code>MOTION3D_API_KEY</code>?</b></summary>

That asset belongs to the Pro catalog (for example, all 27 full multi-section 3D websites are Pro). Ask your agent for **"free MIT assets only"** to use all 49 free MIT templates + 4 MIT design skills + 7 browser tools with zero key.
</details>

---

## What Ships Inside This Repo

Every skill directory is **100% self-contained** (including its own MIT `LICENSE`, starter source, and both `render_video.mjs` & `render_video.py`):

| Skill Directory | Role | Format / Placement | Offline Ready? |
|---|---|---|---|
| [`skills/motion3d`](skills/motion3d/SKILL.md) | **Master Router Skill** + 49-asset index ([`catalog-index.json`](skills/motion3d/references/catalog-index.json)) + zero-MCP CLI ([`motion3d_cli.mjs`](skills/motion3d/scripts/motion3d_cli.mjs)) | Routes all `5+1` Pillars across 49 Free MIT + 4 Design Skills + 7 Browser Tools + 395 live assets | Yes |
| [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) | **Starter #1** — Developer-tool & CLI launch film | `video-skills` / `commercial` / `ui-demo` · `16:9` · `20s` | Yes |
| [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) | **Starter #2** — Vertical UI motion sting for Reels/Shorts/TikTok | `video-skills` / `commercial` / `social-short` · `9:16` · `12s` | Yes |
| [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) | **Starter #3** — 4-color 4×4 Bayer ordered-dither fluid shader | `scenes-shaders` / `webgl-shader` · `WebGL2` · `60fps` · React (`DitherTideCanvas.tsx`) + Vanilla | Yes |
| [`skills/extract-design-md`](skills/extract-design-md/SKILL.md) | **Design Craft #1** — Reference URL / screenshot → strict `DESIGN.md` tokens | `assets-tools` / `agent-skills-other` · WCAG contrast, type scale, radii, motion tokens | Yes |
| [`skills/threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) | **Design Craft #2** — Three.js / WebGL2 60fps & ACES 85/15 lighting guardrails | `assets-tools` / `agent-skills-other` · DPR<=2, hard rAF pause, zero GC allocs | Yes |
| [`skills/web-taste-100-audit`](skills/web-taste-100-audit/SKILL.md) | **Design Craft #3** — 100-point Anti-AI-Slop & Mobile 390px overflow audit | `assets-tools` / `agent-skills-other` · P0/P1/P2 line-level fixes | Yes |
| [`skills/image-to-3d-hero`](skills/image-to-3d-hero/SKILL.md) | **Design Craft #4** — Single image → 60fps offline WebGL2 2.5D depth parallax hero | `assets-tools` / `agent-skills-other` · Includes runnable `depth-parallax-hero-template.html` | Yes |

---

<details>
<summary><b>Under the Hood (For Developers): Deterministic <code>seek(t)</code> Contract, Taxonomy v2 Filters &amp; Architecture</b></summary>

### Deterministic `window.__KINO_RENDER__.seek(t)` Contract
Unlike real-time screen recorders that drop frames on busy CPUs, every Motion3D Video Skill implements a pure deterministic clock:

```js
window.__KINO_RENDER__ = {
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 20.0,
  seek(t) { /* pure frame-exact draw for timestamp t in seconds */ }
};
```

`scripts/render_video.mjs` drives headless Chrome/Chromium/Edge directly via built-in Chrome DevTools Protocol (CDP) using native Node 22+ WebSockets (`optimizeForSpeed: true` lossless PNG capture + safe `Browser.close` timeout guard) and pipes frames straight into FFmpeg.

### Orthogonal Facets & `motion3d-mcp@1.3.1` Search Parameters
- **8 Business Industries (`industry`)**: `ai-tech` (17) · `saas-fintech` (9) · `ecommerce-dtc` (6) · `luxury-fashion` (9) · `studio-portfolio` (13) · `architecture-travel` (13) · `automotive-hardware` (10) · `culture-food-media` (14).
- **6 Capabilities (`capability`)**: `3d-object` (51) · `scroll-choreography` (26) · `cursor-physics` (74) · `configurator-cart` (13) · `live-controller` (18) · `audio-reactive` (23).
- **3-Tier Difficulty (`difficulty`)**: `beginner` · `intermediate` · `advanced`.
- **Live MCP Tools**:
  - `search_motion3d_works(query, pillar, category, industry, capability, theme, tier, limit)`
  - `search_motion3d_skills(query, skill_group, category, aspect_ratio, access, limit)`
  - `get_motion3d_asset_detail(slug, type)`
  - `install_motion3d_asset(slug, type, target_dir, overwrite)`

### Routing Flow
```text
User Prompt ("Build a 3D shader hero" / "Render a 9:16 launch sting")
       │
       ▼
[Step 1] Intent Classification (3D Web | Video Skills | Browser Tools)
       │
       ▼
[Step 2] Match local catalog-index.json (49 Free MIT + 4 Design Skills + 7 Free Tools)
       ├──► Match in 7 Sibling Offline Skills (of 8 total incl. router)? ──► Run immediately 100% offline
       ├──► Match in 49 Free MIT Assets? ──► Anonymous motion3d-mcp@1.3.1 / motion3d_cli.mjs / @motion3d Shadcn CLI
       └──► Need deeper Pro catalog?     ──► Query all 395 live assets via motion3d-mcp@1.3.1
```
</details>

---

## Road to 50+50 Community Unlock Tracker

Every GitHub Star unlocks more permanently free MIT commercial 3D works and Visual Video Skills:

```text
Progress: [██████████░░░░░░░░░░] 49 / 100 Free MIT Assets Unlocked (49%)
          └─ Live Now: 9 Free 3D Works + 40 Free Video Skills (12.4% of 395 verified assets · 13.16% of 304 skills) + 4 MIT Design Skills + 7 Free Browser Tools
```

| Milestone | Target | Free 3D Works | Free Video Skills | Total Free (MIT) | Status |
|---|---|---:|---:|---:|---|
| **Stage 2 (Live Now)** | Current Baseline (`91 + 304 = 395` live + `7` tools + `4` craft skills) | **9** | **40** | **49** | **Live** |
| **Milestone 1** | `300 ★` & `120 + 320` catalog | **15** | **40** | **55** | Upcoming |
| **Milestone 2** | `1,000 ★` & `200 + 320` catalog | **25** | **45** | **70** | Planned |
| **Milestone 3** | `2,500 ★` & `350 + 350` catalog | **50** | **50** | **100** | Goal |

Vote on which works and skills unlock next in the [Road to 50+50 Unlock Vote](https://github.com/maomyu/awesome-3d-ai-websites/issues).

---

## License & Commercial Client Handoff

| Tier | License | Edit & Self-Host | Paid Client Repo Handoff | Resell Raw Templates |
|---|---|---|---|---|
| **This Repo & All 49 Free Starter Assets + 4 Craft Skills** (9 3D/WebGL + 40 Video Skills + 4 Design Skills) | **[MIT License](LICENSE)** | Yes (unlimited) | Yes (zero attribution) | Permitted under MIT notices |
| **Full Pro Catalog** (91 3D Works & 304 Video Skills) | **[Motion3D Commercial License](https://motion3d.dev/licensing/)** | Yes (unlimited) | Yes (finished client sites & MP4s, zero attribution) | No (cannot redistribute raw ZIPs / prompt packs) |
