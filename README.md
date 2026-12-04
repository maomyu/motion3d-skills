# Motion3D Skills (`motion3d-skills`)

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Thin Router](https://img.shields.io/badge/Repo_Size-%3C_200_KB-2563eb.svg)](#architecture--routing-flow)
[![Free Commercial Assets](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%20Live&label=Free%20MIT%20Assets&color=16a34a)](#free-3d--webgl-starter-pack-9-mit-sites)
[![Live MCP Catalog](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.all_total&suffix=%2B%20Assets&label=Live%20MCP%20Catalog&color=7c3aed)](https://motion3d.dev/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)
[![Road to 50+50](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%2F100%20Unlocked&label=Road%20to%2050%2B50&color=ea580c)](#road-to-5050-community-unlock-tracker)

**One thin Agent Router Skill (`< 200 KB`) that dispatches 35 permanently free commercial 3D/WebGL web templates & HTML-to-MP4 Visual Video Skills out of the box—and seamlessly queries all 281+ live assets via official [`motion3d-mcp`](https://github.com/maomyu/motion3d-mcp) when free presets aren't enough.**

Built for **Claude Code, Cursor, OpenAI Codex, Antigravity, OpenClaw, Windsurf, and Cline**.

> Looking for the full curated directory of all 86 live 3D websites + engineering resources? See [**awesome-3d-ai-websites**](https://github.com/maomyu/awesome-3d-ai-websites) or browse live 60fps demos at [**motion3d.dev**](https://motion3d.dev/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch).

---

## 2-Command Quickstart

```bash
# 1. Install the thin Motion3D Router Skill + 3 offline starter skills
npx skills add maomyu/motion3d-skills

# 2. Connect official Motion3D MCP Server (zero API key needed for all 35 free assets!)
claude mcp add motion3d -- npx -y motion3d-mcp
```

**Zero-MCP Alternative for Free 3D Blocks (Shadcn CLI):**

```bash
# Requires an initialized Shadcn components.json (npx shadcn@latest init)
# Outputs a standalone zero-build static folder at motion3d/<slug>/ (serve over HTTP, e.g. npx serve motion3d/dither-tide)
npx shadcn@latest add https://motion3d.dev/r/dither-tide.json
```

*(Using Cursor, Codex, Windsurf, Antigravity, or Cline? Copy the 5-line MCP JSON/TOML config from [motion3d.dev/mcp](https://motion3d.dev/mcp/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch).)*

### Example Prompts After Installing

- *"Use Motion3D to pick a free WebGL2 ambient shader hero for a dark AI landing page and install it."*
- *"Build a 20-second 16:9 launch film for our Rust CLI tool with a live code-diff walkthrough."*
- *"Create a 12-second 9:16 vertical UI motion sting for Reels showing our new SaaS metrics."*
- *"Search Motion3D's live catalog for a 3D interactive hardware X-ray storefront and show the top 3 live previews."*

---

## Road to 50+50 Community Unlock Tracker

Every GitHub Star helps unlock more permanently free MIT commercial 3D websites and Visual Video Skills as our original studio catalog scales:

```text
Progress: [███████░░░░░░░░░░░░░] 35 / 100 Free Assets Unlocked (35%)
          └─ v1.0 Live Now: 9 Free 3D Sites + 26 Free Video Skills (12.5% of 281 live catalog)
```

| Milestone | Trigger Target | Free 3D/WebGL Sites | Free Video Skills | Total Free (MIT) | Status |
|---|---|---:|---:|---:|---|
| **v1.0 (Live Now)** | Launch Baseline (`86 + 195 = 281` live catalog) | **9** | **26** | **35** (`12.5%`) | **Live** |
| **Milestone 1** | `300 ★` & `120 + 240` live catalog | **15** | **32** | **47** | Upcoming |
| **Milestone 2** | `1,000 ★` & `200 + 300` live catalog | **25** | **40** | **65** | Planned |
| **Milestone 3** | `2,500 ★` & `350 + 350` live catalog | **50** | **50** | **100** | Goal |

---

## What Ships Inside This Thin Repo

This repository intentionally stays **text-only and `< 200 KB`** (no bloated MP4s or bundled binaries) so `npx skills add` installs in under 2 seconds:

| Skill Directory | Role | Format / Stack | Offline Ready? |
|---|---|---|---|
| [`skills/motion3d`](skills/motion3d/SKILL.md) | **Master Router Skill** + full 35-asset local index ([`catalog-index.json`](skills/motion3d/references/catalog-index.json)) + deterministic renderer ([`render_video.py`](skills/motion3d/scripts/render_video.py), [`render-protocol.md`](skills/motion3d/references/render-protocol.md)) | Routes Track A (3D Web) & Track B (Video) + 281+ MCP fallback | Yes |
| [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) | **Bundled Starter #1** — Developer-tool & CLI launch film | `16:9` · `1920×1080` · `20s` · 3 palettes + shot grammar + offline renderer | Yes |
| [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) | **Bundled Starter #2** — High-key vertical UI motion sting | `9:16` · `1080×1920` · `12s` · 3 palettes + shot grammar + offline renderer | Yes |
| [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) | **Bundled Starter #3** — 4-color Bayer ordered-dither fluid shader | `WebGL2 / GLSL` · `60fps` · Complete 8-file runnable source in `references/demo/` + Shadcn CLI | Yes |

---

## Free 3D & WebGL Starter Pack (9 MIT Sites)

All 9 permanent free 3D/WebGL works run live at 60fps in your browser and install anonymously via **Shadcn CLI** (`npx shadcn@latest add`) or **`motion3d-mcp`** (`install_motion3d_asset`):

| Preview | Asset & Stack | Category | Live Demo & 1-Line Install |
|---|---|---|---|
| <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="190" alt="Stratum Echo" /> | **Stratum — Abyssal 3D Bathymetric Crystal Hero**<br>`Three.js` · `WebGL / GLSL` · Dark | Hero Landing | [Live 60fps](https://motion3d.dev/preview/stratum-echo/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/stratum-echo/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json` |
| <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="190" alt="Dither Tide" /> | **Dither Tide — 4-Color Ordered Dither Fluid Shader** *(Bundled)*<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/dither-tide/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/dither-tide/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/dither-tide.json` |
| <img src="https://motion3d.dev/media/halftone-swell/cover.webp" width="190" alt="Halftone Swell" /> | **Swell Optics — Halftone Swell 45° Fluid WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Light | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/halftone-swell/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/halftone-swell/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/halftone-swell.json` |
| <img src="https://motion3d.dev/media/pelagic-glass/cover.webp" width="190" alt="Pelagic Glass" /> | **Pelagic Glass — Subsurface Caustics WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/pelagic-glass/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/pelagic-glass/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/pelagic-glass.json` |
| <img src="https://motion3d.dev/media/noctis-loom/cover.webp" width="190" alt="Noctis Loom" /> | **Noctis Loom — Harmonic Silk Ribbon WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/noctis-loom/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/noctis-loom/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/noctis-loom.json` |
| <img src="https://motion3d.dev/media/nocturne-veil/cover.webp" width="190" alt="Nocturne Veil" /> | **Nocturne Veil — 35mm Film-Grain Aurora Mesh Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/nocturne-veil/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/nocturne-veil/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/nocturne-veil.json` |
| <img src="https://motion3d.dev/media/solaia-louvre/cover.webp" width="190" alt="Solaia Louvre" /> | **Solaia — Architectural Louvre Dimmer**<br>`WebGL / GLSL` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/solaia-louvre/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/solaia-louvre/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/solaia-louvre.json` |
| <img src="https://motion3d.dev/media/cairn-seal/cover.webp" width="190" alt="Cairn Seal" /> | **Cairn — Tactile Celadon Vault Seal Pill**<br>`Vanilla JS / CSS3` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/cairn-seal/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/cairn-seal/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/cairn-seal.json` |
| <img src="https://motion3d.dev/media/maren-desk/cover.webp" width="190" alt="Maren Desk" /> | **Maren — Architectural Practice Treasury Desk**<br>`Vanilla JS / CSS3` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/maren-desk/index.html?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · [Details](https://motion3d.dev/works/maren-desk/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)<br>`npx shadcn@latest add https://motion3d.dev/r/maren-desk.json` |

---

## Featured Free Visual Video Skills (8 of 26 MIT Skills)

All **26 permanently free Visual Video Skills** (indexed in [`catalog-index.json`](skills/motion3d/references/catalog-index.json) and browsable at [motion3d.dev/skills/free](https://motion3d.dev/skills/free/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch)) ship with `SKILL.md`, `shot-grammar.md`, 3 curated palettes, deterministic HTML5 canvas templates, and a local 1080p MP4 renderer via anonymous `motion3d-mcp`:

| Preview | Skill Name | Category | Spec | Link & MCP Slug |
|---|---|---|---|---|
| <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="170" alt="Code Diff Devtool Launch" /> | **Code Diff Devtool Launch** *(Bundled)* | UI Demo | `16:9` · `20s` | [Preview & Docs](https://motion3d.dev/skills/code-diff-devtool-launch/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `code-diff-devtool-launch` |
| <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="170" alt="Vertical Velocity Sting" /> | **Vertical Velocity Sting** *(Bundled)* | Social Short | `9:16` · `12s` | [Preview & Docs](https://motion3d.dev/skills/vertical-velocity-sting/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `vertical-velocity-sting` |
| <img src="https://motion3d.dev/media/skills/turbine-cutaway-exploded-view/cover.webp" width="170" alt="3D Turbine Cutaway" /> | **3D Turbine Cutaway & Exploded Hardware** | Launch Film | `16:9` · `18s` | [Preview & Docs](https://motion3d.dev/skills/turbine-cutaway-exploded-view/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `turbine-cutaway-exploded-view` |
| <img src="https://motion3d.dev/media/skills/acoustic-waveform-reveal/cover.webp" width="170" alt="Acoustic Waveform Reveal" /> | **Acoustic Waveform Reveal** | Brand Ident | `16:9` · `20s` | [Preview & Docs](https://motion3d.dev/skills/acoustic-waveform-reveal/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `acoustic-waveform-reveal` |
| <img src="https://motion3d.dev/media/skills/satellite-trilateration-explainer/cover.webp" width="170" alt="Satellite Trilateration" /> | **Satellite Atomic Clock & Trilateration Explainer** | Explainer | `16:9` · `15s` | [Preview & Docs](https://motion3d.dev/skills/satellite-trilateration-explainer/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `satellite-trilateration-explainer` |
| <img src="https://motion3d.dev/media/skills/voxel-terrain-galaxy-reel/cover.webp" width="170" alt="Voxel Terrain Galaxy" /> | **3D Voxel Terrain Wave & Particle Galaxy** | Motion Craft | `16:9` · `15s` | [Preview & Docs](https://motion3d.dev/skills/voxel-terrain-galaxy-reel/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `voxel-terrain-galaxy-reel` |
| <img src="https://motion3d.dev/media/skills/liquid-mercury-logo-reveal/cover.webp" width="170" alt="Liquid Mercury Logo Reveal" /> | **Liquid Mercury Logo Reveal** | Brand Ident | `16:9` · `8s` | [Preview & Docs](https://motion3d.dev/skills/liquid-mercury-logo-reveal/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `liquid-mercury-logo-reveal` |
| <img src="https://motion3d.dev/media/skills/launch-prompt-command-pack/cover.webp" width="170" alt="Launch Prompt Command Pack" /> | **Launch Prompt & Command Shot Pack** | Shot Pack | `16:9` · `18s` | [Preview & Docs](https://motion3d.dev/skills/launch-prompt-command-pack/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) · `launch-prompt-command-pack` |

Browse all **26 free video skills** in [`skills/motion3d/references/catalog-index.json`](skills/motion3d/references/catalog-index.json) or on the web at [motion3d.dev/skills/free](https://motion3d.dev/skills/free/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch).

---

## Architecture & Routing Flow

```text
User Prompt ("Build a 3D shader hero" / "Render a 9:16 launch sting")
       │
       ▼
[Step 1] Intent Classification ──► Track A: 3D/WebGL Site  |  Track B: 1080p Visual Video
       │
       ▼
[Step 2] Read local catalog-index.json (35 Free MIT Assets: 9 3D + 26 Video Skills)
       │
       ├──► Match in 3 Bundled Starters? ──► Execute immediately offline (0 external calls)
       ├──► Match in 35 Free Assets?     ──► Anonymous motion3d-mcp install OR Shadcn CLI
       └──► Need deeper Pro catalog?     ──► Query all 281+ live assets via motion3d-mcp
                                              (search_motion3d_works / search_motion3d_skills)
```

---

## Commercial License Summary

- **This Router Repo & All 35 Free Starter Assets**: Licensed under the **[MIT License](LICENSE)** — free for personal and commercial client projects, no attribution gate, no trial expiration.
- **Full Pro Catalog (86+ 3D Sites & 195+ Visual Video Skills)**: Governed by the [Motion3D Commercial License](https://motion3d.dev/licensing/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch). Members authenticate `motion3d-mcp` with a personal `m3d_...` API token (`MOTION3D_API_KEY`) from [motion3d.dev/plans](https://motion3d.dev/plans/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch).

---

## 中文速览

**`motion3d-skills`** 是 [Motion3D](https://motion3d.dev/zh/?utm_source=github&utm_medium=skills_repo&utm_campaign=v1_launch) 官方推出的轻量级 AI Agent 调度技能包（全仓 `< 200 KB`），适配 **Claude Code、Cursor、Codex、Antigravity、OpenClaw** 等主流编程智能体：

- **开箱即用 35 套永久免费 MIT 商业资产**：内置 **9 套免费 3D/WebGL 网站/着色器**与 **26 套免费 HTML-to-MP4 视觉视频 Skill** 完整索引，并自带 3 套离线精简起步 Skill（代码 Diff 发布片、9:16 竖屏交互快闪、4 色 Bayer 抖动流体 WebGL2 着色器）。
- **两行命令完成部署**：
  ```bash
  npx skills add maomyu/motion3d-skills
  claude mcp add motion3d -- npx -y motion3d-mcp
  ```
- **免费优先 + 全库 281+ 实时检索**：先匹配本地 35 套免费资产（支持匿名零 Key 安装或 Shadcn CLI 一键接入），当免费资产无法覆盖复杂整站或定制发布片时，自动通过 `motion3d-mcp` 实时检索全部 **86 套原创 3D 交互网站 + 195 套视觉视频技能**并返回在线预览链接。
- **Road to 50+50 社区解锁计划**：当前 v1.0 已解锁 `9 + 26 = 35` 套永久免费资产，随 Star 里程碑（`300 ★ → 1,000 ★ → 2,500 ★`）逐步免费解锁至 `50 套 3D 网站 + 50 套视频技能`。
