<div align="center">

# Motion3D Skills (`motion3d-skills`)

**Self-contained MIT Agent Skills (`< 300 KB`) for Three.js / WebGL2 3D websites and deterministic HTML-to-MP4 launch videos—plus a live router to 35 free MIT assets & 281+ studio blueprints via [`motion3d-mcp`](https://github.com/maomyu/motion3d-mcp).**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Offline Ready](https://img.shields.io/badge/Offline_Starters-4_Self--Contained-2563eb.svg)](#what-ships-inside-this-repo)
[![Free Commercial Assets](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%20Live&label=Free%20MIT%20Assets&color=16a34a)](#free-3d--webgl-starter-pack-9-mit-sites)
[![Live MCP Catalog](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.all_total&suffix=%2B%20Assets&label=Live%20MCP%20Catalog&color=7c3aed)](https://motion3d.dev/)
[![Road to 50+50](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fmotion3d.dev%2Fstats.json&query=%24.free_total&suffix=%2F100%20Unlocked&label=Road%20to%2050%2B50&color=ea580c)](#road-to-5050-community-unlock-tracker)

Built for **Claude Code · Cursor · OpenAI Codex · Antigravity · OpenClaw · Windsurf · Cline**

[Live 3D Gallery](https://motion3d.dev/free/) · [26 Free Video Skills](https://motion3d.dev/skills/free/) · [Official MCP](https://github.com/maomyu/motion3d-mcp) · [Awesome 3D AI Web](https://github.com/maomyu/awesome-3d-ai-websites) · [中文速览](#-中文速览)

</div>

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
      <b>motion3d (Router)</b><br />
      <sub>Dispatches 35 Free MIT + 281+ Live MCP</sub>
    </td>
  </tr>
</table>

---

## 2-Command Quickstart

```bash
# 1. Install all 4 self-contained skills (Router + 2 Video Skills + 1 WebGL2 Shader)
npx skills add maomyu/motion3d-skills

# Or install a single self-contained skill directly (100% offline-ready):
npx skills add maomyu/motion3d-skills --skill code-diff-devtool-launch
npx skills add maomyu/motion3d-skills --skill vertical-velocity-sting
npx skills add maomyu/motion3d-skills --skill dither-tide-shader

# 2. (Optional) Connect official Motion3D MCP Server — zero API key for all 35 free MIT assets
claude mcp add motion3d -- npx -y motion3d-mcp
```

**Zero-MCP Alternative for All 9 Free 3D/WebGL Blocks (Shadcn CLI):**

```bash
# Writes a standalone zero-build static folder at motion3d/<slug>/ (serve via npx serve motion3d/dither-tide)
npx shadcn@latest add https://motion3d.dev/r/dither-tide.json
```

*(Using Cursor, Codex, DeepSeek Cherry Studio, Windsurf, Antigravity, or Cline? Grab the 5-line config at [motion3d.dev/mcp](https://motion3d.dev/mcp/).)*

### Example Prompts After Installing

- *"Use `code-diff-devtool-launch` to render a 20s 1080p launch video for our Rust CLI with a custom diff and `npx` install command."*
- *"Use `vertical-velocity-sting` to produce a 12s 9:16 Reels promo for our SaaS metrics in the `obsidian-volt` palette."*
- *"Use `dither-tide-shader` to build a 60fps interactive WebGL2 hero background for our dark AI landing page."*
- *"Search Motion3D's live catalog for a 3D hardware X-ray storefront and show the top 3 live previews."*

---

## What Ships Inside This Repo

Every skill directory is **100% self-contained**—installing any single skill with `--skill <name>` includes its own runnable HTML starter or WebGL source and local `scripts/render_video.py`, with zero broken cross-directory paths:

| Skill Directory | Role | Format / Stack | Self-Contained Offline? |
|---|---|---|---|
| [`skills/motion3d`](skills/motion3d/SKILL.md) | **Master Router Skill** + full 35-asset local index ([`catalog-index.json`](skills/motion3d/references/catalog-index.json)) + deterministic render protocol ([`render-protocol.md`](skills/motion3d/references/render-protocol.md)) | Routes Track A (3D Web) & Track B (Video) + 281+ live MCP fallback | Yes |
| [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) | **Starter #1** — Architectural developer-tool & CLI launch film | `16:9` · `1920×1080` · `20s` · `starter-template.html` + `render_video.py` + 3 palettes | Yes |
| [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) | **Starter #2** — High-key vertical UI motion sting for Reels/Shorts | `9:16` · `1080×1920` · `12s` · `starter-template.html` + `render_video.py` + 3 palettes | Yes |
| [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) | **Starter #3** — 4-color 4×4 Bayer ordered-dither fluid shader | `WebGL2 / GLSL` · `60fps` · Complete 8-file runnable source in `references/demo/` | Yes |

---

## Free 3D & WebGL Starter Pack (9 MIT Sites)

All **9 permanent free 3D/WebGL works** run live at 60fps in your browser and install anonymously via **Shadcn CLI** or **`motion3d-mcp`**:

| Preview | Asset & Stack | Category | Live Demo & 1-Line Install |
|---|---|---|---|
| <img src="https://motion3d.dev/media/stratum-echo/cover.webp" width="180" alt="Stratum Echo" /> | **Stratum — Abyssal 3D Bathymetric Crystal Hero**<br>`Three.js` · `WebGL / GLSL` · Dark | Hero Landing | [Live 60fps](https://motion3d.dev/preview/stratum-echo/index.html) · [Details](https://motion3d.dev/works/stratum-echo/)<br>`npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json` |
| <img src="https://motion3d.dev/media/dither-tide/cover.webp" width="180" alt="Dither Tide" /> | **Dither Tide — 4-Color Ordered Dither Fluid Shader** *(Bundled)*<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/dither-tide/index.html) · [Details](https://motion3d.dev/works/dither-tide/)<br>`npx shadcn@latest add https://motion3d.dev/r/dither-tide.json` |
| <img src="https://motion3d.dev/media/halftone-swell/cover.webp" width="180" alt="Halftone Swell" /> | **Swell Optics — Halftone Swell 45° Fluid WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Light | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/halftone-swell/index.html) · [Details](https://motion3d.dev/works/halftone-swell/)<br>`npx shadcn@latest add https://motion3d.dev/r/halftone-swell.json` |
| <img src="https://motion3d.dev/media/pelagic-glass/cover.webp" width="180" alt="Pelagic Glass" /> | **Pelagic Glass — Subsurface Caustics WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/pelagic-glass/index.html) · [Details](https://motion3d.dev/works/pelagic-glass/)<br>`npx shadcn@latest add https://motion3d.dev/r/pelagic-glass.json` |
| <img src="https://motion3d.dev/media/noctis-loom/cover.webp" width="180" alt="Noctis Loom" /> | **Noctis Loom — Harmonic Silk Ribbon WebGL2 Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/noctis-loom/index.html) · [Details](https://motion3d.dev/works/noctis-loom/)<br>`npx shadcn@latest add https://motion3d.dev/r/noctis-loom.json` |
| <img src="https://motion3d.dev/media/nocturne-veil/cover.webp" width="180" alt="Nocturne Veil" /> | **Nocturne Veil — 35mm Film-Grain Aurora Mesh Shader**<br>`WebGL / GLSL` · `HTML5` · Dark | WebGL Shader | [Live 60fps](https://motion3d.dev/preview/nocturne-veil/index.html) · [Details](https://motion3d.dev/works/nocturne-veil/)<br>`npx shadcn@latest add https://motion3d.dev/r/nocturne-veil.json` |
| <img src="https://motion3d.dev/media/solaia-louvre/cover.webp" width="180" alt="Solaia Louvre" /> | **Solaia — Architectural Louvre Dimmer**<br>`WebGL / GLSL` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/solaia-louvre/index.html) · [Details](https://motion3d.dev/works/solaia-louvre/)<br>`npx shadcn@latest add https://motion3d.dev/r/solaia-louvre.json` |
| <img src="https://motion3d.dev/media/cairn-seal/cover.webp" width="180" alt="Cairn Seal" /> | **Cairn — Tactile Celadon Vault Seal Pill**<br>`Vanilla JS / CSS3` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/cairn-seal/index.html) · [Details](https://motion3d.dev/works/cairn-seal/)<br>`npx shadcn@latest add https://motion3d.dev/r/cairn-seal.json` |
| <img src="https://motion3d.dev/media/maren-desk/cover.webp" width="180" alt="Maren Desk" /> | **Maren — Architectural Practice Treasury Desk**<br>`Vanilla JS / CSS3` · `HTML5` · Light | Interactive UI | [Live 60fps](https://motion3d.dev/preview/maren-desk/index.html) · [Details](https://motion3d.dev/works/maren-desk/)<br>`npx shadcn@latest add https://motion3d.dev/r/maren-desk.json` |

---

## Featured Free Visual Video Skills (8 of 26 MIT Skills)

All **26 permanently free Visual Video Skills** (indexed in [`catalog-index.json`](skills/motion3d/references/catalog-index.json) and browsable at [motion3d.dev/skills/free](https://motion3d.dev/skills/free/)) ship with `SKILL.md`, `shot-grammar.md`, 3 palettes, deterministic HTML5 templates, and local 1080p MP4 rendering via anonymous `motion3d-mcp`:

| Preview | Skill Name | Category | Spec | Link & MCP Slug |
|---|---|---|---|---|
| <img src="https://motion3d.dev/media/skills/code-diff-devtool-launch/cover.webp" width="160" alt="Code Diff Devtool Launch" /> | **Code Diff Devtool Launch** *(Bundled Offline)* | UI Demo | `16:9` · `20s` | [Docs](https://motion3d.dev/skills/code-diff-devtool-launch/) · `code-diff-devtool-launch` |
| <img src="https://motion3d.dev/media/skills/vertical-velocity-sting/cover.webp" width="160" alt="Vertical Velocity Sting" /> | **Vertical Velocity Sting** *(Bundled Offline)* | Social Short | `9:16` · `12s` | [Docs](https://motion3d.dev/skills/vertical-velocity-sting/) · `vertical-velocity-sting` |
| <img src="https://motion3d.dev/media/skills/turbine-cutaway-exploded-view/cover.webp" width="160" alt="3D Turbine Cutaway" /> | **3D Turbine Cutaway & Exploded Hardware** | Launch Film | `16:9` · `18s` | [Docs](https://motion3d.dev/skills/turbine-cutaway-exploded-view/) · `turbine-cutaway-exploded-view` |
| <img src="https://motion3d.dev/media/skills/acoustic-waveform-reveal/cover.webp" width="160" alt="Acoustic Waveform Reveal" /> | **Acoustic Waveform Reveal** | Brand Ident | `16:9` · `20s` | [Docs](https://motion3d.dev/skills/acoustic-waveform-reveal/) · `acoustic-waveform-reveal` |
| <img src="https://motion3d.dev/media/skills/satellite-trilateration-explainer/cover.webp" width="160" alt="Satellite Trilateration" /> | **Satellite Atomic Clock & Trilateration Explainer** | Explainer | `16:9` · `15s` | [Docs](https://motion3d.dev/skills/satellite-trilateration-explainer/) · `satellite-trilateration-explainer` |
| <img src="https://motion3d.dev/media/skills/voxel-terrain-galaxy-reel/cover.webp" width="160" alt="Voxel Terrain Galaxy" /> | **3D Voxel Terrain Wave & Particle Galaxy** | Motion Craft | `16:9` · `15s` | [Docs](https://motion3d.dev/skills/voxel-terrain-galaxy-reel/) · `voxel-terrain-galaxy-reel` |
| <img src="https://motion3d.dev/media/skills/liquid-mercury-logo-reveal/cover.webp" width="160" alt="Liquid Mercury Logo Reveal" /> | **Liquid Mercury Logo Reveal** | Brand Ident | `16:9` · `8s` | [Docs](https://motion3d.dev/skills/liquid-mercury-logo-reveal/) · `liquid-mercury-logo-reveal` |
| <img src="https://motion3d.dev/media/skills/launch-prompt-command-pack/cover.webp" width="160" alt="Launch Prompt Command Pack" /> | **Launch Prompt & Command Shot Pack** | Shot Pack | `16:9` · `18s` | [Docs](https://motion3d.dev/skills/launch-prompt-command-pack/) · `launch-prompt-command-pack` |

---

## Road to 50+50 Community Unlock Tracker

Every GitHub Star unlocks more permanently free MIT commercial 3D websites and Visual Video Skills as the studio catalog scales:

```text
Progress: [███████░░░░░░░░░░░░░] 35 / 100 Free MIT Assets Unlocked (35%)
          └─ Live Now: 9 Free 3D Sites + 26 Free Video Skills (12.5% of 281 live catalog)
```

| Milestone | Target | Free 3D/WebGL Sites | Free Video Skills | Total Free (MIT) | Status |
|---|---|---:|---:|---:|---|
| **v1.1 (Live Now)** | Launch Baseline (`86 + 195 = 281` live) | **9** | **26** | **35** | **Live** |
| **Milestone 1** | `300 ★` & `120 + 240` catalog | **15** | **32** | **47** | Upcoming |
| **Milestone 2** | `1,000 ★` & `200 + 300` catalog | **25** | **40** | **65** | Planned |
| **Milestone 3** | `2,500 ★` & `350 + 350` catalog | **50** | **50** | **100** | Goal |

Vote on which works unlock next in the pinned [Road to 50+50 Unlock Vote](https://github.com/maomyu/awesome-3d-ai-websites/issues) thread.

---

## Architecture & Routing Flow

```text
User Prompt ("Build a 3D shader hero" / "Render a 9:16 launch sting")
       │
       ▼
[Step 1] Intent Classification ──► Track A: 3D/WebGL Site  |  Track B: 1080p Visual Video
       │
       ▼
[Step 2] Match local catalog-index.json (35 Free MIT Assets: 9 3D + 26 Video Skills)
       │
       ├──► Match in 3 Bundled Starters? ──► Run immediately 100% offline (zero network calls)
       ├──► Match in 35 Free MIT Assets? ──► Anonymous motion3d-mcp install OR Shadcn CLI
       └──► Need deeper Pro catalog?     ──► Query all 281+ live assets via motion3d-mcp
```

---

## License

- **This Repository & All 35 Free Starter Assets**: **[MIT License](LICENSE)** — free for personal and commercial client projects, no attribution wall, no trial expiration.
- **Full Pro Catalog (86+ 3D Sites & 195+ Visual Video Skills)**: Governed by the [Motion3D Commercial License](https://motion3d.dev/licensing/).

---

## 中文速览

**`motion3d-skills`** 是 [Motion3D](https://motion3d.dev/zh/) 开源的轻量级 AI Agent 技能包（`< 300 KB`），适配 **Claude Code、Cursor、Codex、Antigravity、OpenClaw** 等主流编程智能体：

- **4 套完全独立离线可跑的 MIT 技能**：支持整包安装或 `--skill <名称>` 单装，两个视频起步 Skill（`code-diff-devtool-launch`、`vertical-velocity-sting`）均内置完整 `starter-template.html` 与 `render_video.py`，离线本地直渲 1080p MP4，零跨目录断链。
- **两行命令完成部署**：
  ```bash
  npx skills add maomyu/motion3d-skills
  claude mcp add motion3d -- npx -y motion3d-mcp
  ```
- **免费优先 + 全库 281+ 实时检索**：先匹配本地 **35 套永久免费 MIT 商用资产**（9 套 3D/WebGL 源码 + 26 套 HTML-to-MP4 视频技能，零 Key 匿名安装），需要更复杂整站或定制发布片时自动经 `motion3d-mcp` 检索全库 281+ 实时作品。
