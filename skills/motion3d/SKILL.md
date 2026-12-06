---
name: motion3d
description: "Master router for Motion3D Taxonomy v2: dispatches 46 free MIT commercial 3D/WebGL web templates & HTML-to-MP4 visual video skills plus 2 free browser 3D tools, and queries all 382 live assets via motion3d-mcp@1.3.0. Use when building 3D websites, sections, components, shaders, or programmatic launch videos; not for raw footage editing."
license: MIT
metadata:
  author: Motion3D
  version: "2.0.0"
  taxonomy_version: "2.0.0"
  homepage: "https://motion3d.dev"
  mcp_server: "motion3d-mcp"
---

# Motion3D — Master 3D Web & Visual Video Router (Taxonomy v2)

> **Self-Contained Router (`46` Free MIT Assets + `2` Free Browser Tools · `382` Live Catalog via MCP)**
> Routes interactive 3D/WebGL web builds and deterministic 1080p HTML-to-MP4 videos to the cleanest verified asset—starting with **46 permanently free MIT assets** (`9` 3D works + `37` Visual Video Skills, `12.50%` free ratio on skills) and **2 zero-login browser 3D tools**, then querying all **382 verified live assets** (`86` 3D works + `296` Video Skills) via `motion3d-mcp@1.3.0`.
> *中文触发提示：3D 网站模板 / 3D 首屏 / 交互组件 / WebGL2 着色器、HTML-to-MP4 产品发布片与在线 3D 工具总调度（优先匹配 46 套永久免费 MIT 资产，按需经 `motion3d-mcp@1.3.0` 检索 382 套全库）。*

---

## Step 1 — Classify User Intent Across Taxonomy v2 (`5 + 1` Pillars)

Identify which pillar and track the user needs before recommending or installing anything:

### Track A — 3D / WebGL Interactive Web (`work`, 86 live works · 9 Free MIT)
| Pillar | Route | Live Count | Subcategories |
|---|---|---:|---|
| **Websites** (`websites`) | `https://motion3d.dev/templates/` | **26** | `full-website` (7), `ecommerce-store` (11), `portfolio-studio` (3), `scroll-film` (5) |
| **Sections** (`sections`) | `https://motion3d.dev/sections/` | **27** | `hero-section` (14), `scroll-section` (4), `product-stage` (7), `interactive-footer` (2) |
| **Components** (`components`) | `https://motion3d.dev/components/` | **15** | `3d-ui` (4), `micro-interaction` (3), `navigation-layout` (2), `data-hud` (6) |
| **Shaders & 3D** (`scenes-shaders`) | `https://motion3d.dev/scenes-shaders/` | **18** | `3d-scene` (5), `webgl-shader` (8), `ambient-background` (5) |

### Track B — Programmatic Visual Video (`skill`, 296 live skills · 37 Free MIT)
| Pillar | Route | Live Count | Groups & Subcategories |
|---|---|---:|---|
| **Video Skills** (`video-skills`) | `https://motion3d.dev/skills/` | **296** | **`commercial` (195)**: `launch-film` (61), `ui-demo` (61), `brand-ident` (37), `social-short` (36)<br>**`editorial-craft` (101)**: `explainer` (46), `motion-craft` (37), `shot-pack` (18) |

### Track C — Zero-Login Browser 3D Tools (`tool`, 2 Free)
| Pillar | Route | Live Count | Free Browser Tools |
|---|---|---:|---|
| **Assets & Tools** (`assets-tools`) | `https://motion3d.dev/tools/` | **2** | [WebGL Hero Generator](https://motion3d.dev/tools/webgl-hero-generator/) · [3D Showcase Mockup](https://motion3d.dev/tools/3d-showcase-mockup/) |

### Orthogonal Facets (Taxonomy v2)
- **8 Pure Business Industries** (web works): `ai-tech` (16), `saas-fintech` (8), `ecommerce-dtc` (6), `luxury-fashion` (9), `studio-portfolio` (12), `architecture-travel` (12), `automotive-hardware` (10), `culture-food-media` (13).
- **6 Orthogonal Capabilities** (web works): `3d-object`, `scroll-choreography`, `cursor-physics`, `configurator-cart`, `live-controller`, `audio-reactive`.
- **Normalized 3-Tier Difficulty** (all works & skills): `beginner`, `intermediate`, `advanced`.
- **Themes** (web works): `dark` (47), `light` (33), `editorial-color` (6).

**Out of Scope:** Do **not** route raw camera footage editing, NLE color grading, audio stem mixing, or backend CRUD scaffolding here—tell the user clearly and handle with standard engineering tools.

If the request is ambiguous (for example, "make a launch showcase for my AI app"), briefly ask whether they want an **interactive 3D website/section** (Track A), a **1080p launch video** (Track B), or both.

---

## Step 2 — Match the Local Free Index First

Always read [catalog-index.json](references/catalog-index.json) first (`9` free 3D works + `37` free Visual Video Skills + `2` free browser 3D tools, MIT commercial license, zero login).

Score candidates against the user's request by:
1. **Pillar & Subcategory**:
   - Free 3D works cover `sections` (`hero-section`), `components` (`micro-interaction`, `data-hud`), and `scenes-shaders` (`webgl-shader`, `ambient-background`). Multi-section `websites` live in the full MCP catalog.
   - Free Video Skills span both `commercial` (`launch-film`, `ui-demo`, `brand-ident`, `social-short`) and `editorial-craft` (`explainer`, `motion-craft`, `shot-pack`).
2. **Industry, Capability, Theme & Difficulty**:
   - Web works: match `industry` (8 business verticals), `capabilities` (`3d-object`, `scroll-choreography`, `cursor-physics`, `configurator-cart`, `live-controller`, `audio-reactive`), `theme`, and `difficulty` (`beginner` / `intermediate` / `advanced`).
   - Video skills: match `skill_group`, `category`, `aspect_ratio` (`16:9` widescreen vs `9:16` Reels/Shorts/TikTok), `duration_s` (`8s`–`20s`), and `difficulty`.
3. **Domain & Visual Mood**: Match `tags`, `palettes`, and `use_cases` against the user's product and audience.

Present the top **1–3** free matches with their verified live preview or canonical detail URLs from `catalog-index.json`.

---

## Step 3 — Execute Zero-Login Free Assets

Once a free asset matches, pick the fastest path that works in the user's current environment:

### Path 3A — Instant Self-Contained Offline Starter Skills (Zero External Calls)
Three self-contained MIT starter skills ship alongside this router in `maomyu/motion3d-skills`, each with its own runnable source or HTML starter + dual-runtime deterministic renderers (`scripts/render_video.mjs` for zero-Python Node 22+ & Chrome CDP, plus `scripts/render_video.py` for Python Playwright):
- `code-diff-devtool-launch` — 16:9 20s architectural developer-tool & CLI launch film (`video-skills` / `commercial` / `ui-demo`, includes `references/starter-template.html` + `scripts/render_video.mjs` / `render_video.py`)
- `vertical-velocity-sting` — 9:16 12s high-key vertical UI motion sting (`video-skills` / `commercial` / `social-short`, includes `references/starter-template.html` + `scripts/render_video.mjs` / `render_video.py`)
- `dither-tide-shader` — 60fps 4-color WebGL2 4×4 Bayer ordered-dither fluid shader (`scenes-shaders` / `webgl-shader`, includes native React component `references/react/DitherTideCanvas.tsx` + complete runnable 8-file vanilla source in `references/demo/`)
- Shared offline video protocol: [render-protocol.md](references/render-protocol.md) (`window.__KINO_RENDER__` contract), [render_video.mjs](scripts/render_video.mjs), and [render_video.py](scripts/render_video.py) (run `--check-env` first if unsure about local browser/FFmpeg setup).

If the user's request matches one of these three, invoke or follow that sibling skill immediately—zero network calls or MCP setup required.

### Path 3B — Install Any of the 46 Free Assets via Anonymous MCP or Zero-MCP CLI (Zero API Key)
For all **9 Free 3D Works** and **37 Free Video Skills**, both `motion3d-mcp@1.3.0` and the bundled zero-dependency CLI work **100% anonymously with zero API key**:
1. **If `motion3d-mcp` is connected (Claude Code / Cursor / Codex / Antigravity / Cline)**:
   Call `install_motion3d_asset(slug="<slug>", type="work" | "skill", overwrite=true)` (or pass a custom `target_dir`).
   - Video Skills unpack cleanly into `.agents/skills/<slug>/` with `SKILL.md`, `references/shot-grammar.md`, `references/design-tokens.json`, `references/starter-template.html`, `scripts/render_video.py` (+ `render_video.mjs` on newly synced bundles), and MIT `LICENSE`.
   - 3D Works unpack cleanly into `./motion3d-<slug>/` with runnable standalone source (`index.html`, shaders/JS/CSS, offline `vendor/`), customization guides, and MIT `LICENSE`.
2. **If running in a Skills-first agent without stdio MCP (such as DeepSeek Harness `dsh`, or any shell-capable agent)**:
   Use the bundled zero-dependency CLI [scripts/motion3d_cli.mjs](scripts/motion3d_cli.mjs) directly via Node 18+ (supports anonymous install of all 46 free MIT assets, or Pro assets when `MOTION3D_API_KEY` is set):
   ```bash
   # Search all 86 live 3D works or 296 live video skills
   node scripts/motion3d_cli.mjs search --type work --pillar sections --free
   node scripts/motion3d_cli.mjs search --type skill --aspect 9:16 --free

   # Install any free MIT asset directly into a target folder (zero API key)
   node scripts/motion3d_cli.mjs install stratum-echo --dir ./my-hero
   node scripts/motion3d_cli.mjs install acoustic-waveform-reveal --dir ./my-video

   # Preview any installed 3D work locally (zero-dependency HTTP server; avoids file:// blank screen)
   node scripts/motion3d_cli.mjs preview ./my-hero
   ```
3. If the user prefers MCP in Claude Code, share the 1-line setup command:
   ```bash
   claude mcp add motion3d -- npx -y motion3d-mcp
   ```
   *(Cursor, Codex, Windsurf, Antigravity, and Cline JSON/TOML configs are documented at `https://motion3d.dev/mcp/`.)*

### Path 3C — Zero-MCP Shadcn CLI & React / Next.js Integration for All 9 Free 3D Blocks
For any of the **9 Free 3D/WebGL works** (`stratum-echo`, `dither-tide`, `halftone-swell`, `pelagic-glass`, `noctis-loom`, `nocturne-veil`, `solaia-louvre`, `cairn-seal`, `maren-desk`), offer the zero-MCP 1-line Shadcn registry install (requires an initialized Shadcn `components.json` via `npx shadcn@latest init`):
```bash
npx shadcn@latest add https://motion3d.dev/r/<slug>.json
```
- **React / Next.js / Vite apps**: Each block installs an importable `'use client'` React component (`components/<slug>.tsx` — native WebGL2 `<canvas>` for `dither-tide`, responsive iframe stage for the other 8) alongside the static source in `public/motion3d/<slug>/` (automatically served at `/motion3d/<slug>/index.html`).
- **Non-Shadcn / static HTML projects**: Prefer `motion3d-mcp` (`install_motion3d_asset`) or copy the bundled `references/demo/` or `references/react/DitherTideCanvas.tsx` directly so `components.json` is not required.

---

## Step 4 — Live MCP Fallback Across All 382 Verified Assets

When the 46 free assets do not satisfy the user's specific format, industry, or production depth—for example:
- a full multi-section flagship 3D storefront or scroll film (`pillar="websites"`),
- a 3D hardware X-ray teardown, product stage, or interactive footer (`pillar="sections"`),
- a 3D UI widget, spatial card, or fintech telemetry cockpit (`pillar="components"`),
- a standalone 3D world or live-controller GLSL shader (`pillar="scenes-shaders"`),
- a specialized commercial launch trailer or editorial motion explainer from the 296 live Video Skills catalog (`pillar="video-skills"`),

query the live Motion3D catalog dynamically via `motion3d-mcp@1.3.0` using **Taxonomy v2 parameters**:

1. **Search Live Catalog**:
   - **Track A (3D Works — 86 live)**:
     ```text
     search_motion3d_works(
       query="...",
       pillar="websites" | "sections" | "components" | "scenes-shaders",
       category="full-website" | "ecommerce-store" | "portfolio-studio" | "scroll-film"
              | "hero-section" | "scroll-section" | "product-stage" | "interactive-footer"
              | "3d-ui" | "micro-interaction" | "navigation-layout" | "data-hud"
              | "3d-scene" | "webgl-shader" | "ambient-background",
       industry="ai-tech" | "saas-fintech" | "ecommerce-dtc" | "luxury-fashion"
              | "studio-portfolio" | "architecture-travel" | "automotive-hardware" | "culture-food-media",
       capability="3d-object" | "scroll-choreography" | "cursor-physics"
                | "configurator-cart" | "live-controller" | "audio-reactive",
       tier="all",
       limit=12
     )
     ```
   - **Track B (Video Skills — 296 live)**:
     ```text
     search_motion3d_skills(
       query="...",
       skill_group="commercial" | "editorial-craft",
       category="launch-film" | "ui-demo" | "brand-ident" | "social-short"
              | "explainer" | "motion-craft" | "shot-pack",
       aspect_ratio="16:9" | "9:16" | "1:1",
       access="all",
       limit=15
     )
     ```
2. **Present Top 3 Verified Matches**:
   Show each candidate's title, pillar/category, tier (`free` / `featured` / `standard`), normalized `difficulty` (`beginner` / `intermediate` / `advanced`), tech stack or aspect ratio, concise description, and the real canonical URL returned by the tool:
   - 3D Work details: `https://motion3d.dev/works/<slug>/`
   - 3D Work live 60fps preview: `https://motion3d.dev/preview/<slug>/index.html`
   - Video Skill details: `https://motion3d.dev/skills/<slug>/`
   - Optionally call `get_motion3d_asset_detail(slug="<slug>")` to verify palettes, capabilities, resolution, and file manifest before installing.
3. **Install or Guide Token Setup**:
   - Call `install_motion3d_asset(slug="<slug>", type="work" | "skill")`.
   - If the tool returns `AUTH_REQUIRED`, `MEMBERSHIP_REQUIRED`, or `UPGRADE_OR_BUY`:
     1. Explain clearly that this is a Pro catalog asset (while reiterating the closest free MIT alternative if useful).
     2. Share the live preview link and pricing page (`https://motion3d.dev/plans/`).
     3. Show the token setup steps once entitled: sign in at `https://motion3d.dev` → **Account → API Token (MCP / CLI)** → generate a personal `m3d_...` token → configure MCP with:
        ```bash
        claude mcp add motion3d -e MOTION3D_API_KEY="<your-m3d-token>" -- npx -y motion3d-mcp
        ```

---

## Hard Boundaries & Safety Rules

- **Never fabricate previews or metrics**: Only output URLs, slugs, pillars, categories, and counts returned by [catalog-index.json](references/catalog-index.json) or live `motion3d-mcp` tool responses.
- **Ask before writing heavy assets into git repos**: Confirm `target_dir` before extracting full 3D bundles or rendered MP4 videos into a user's tracked repository; suggest `.gitignore` or `./out/` for rendered MP4 files.
- **Zero credential leakage**: Never print, log, commit, or echo a user's real `MOTION3D_API_KEY` into files, prompts, or git history.
- **Respect license tiers**: All 46 free assets, the 2 browser 3D tools, and this router are free to use (40 assets MIT-licensed for commercial use); never attempt to scrape, reconstruct, or bypass authorization for Pro catalog packages.
