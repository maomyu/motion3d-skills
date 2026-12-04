---
name: motion3d
description: "Master router for Motion3D: dispatches 35 free commercial 3D/WebGL web templates and HTML-to-MP4 visual video skills, and queries 281+ live assets via motion3d-mcp. Use when building 3D web heroes, shaders, or programmatic launch videos; not for raw footage editing."
license: MIT
metadata:
  author: Motion3D
  version: "1.0.0"
  homepage: "https://motion3d.dev/?utm_source=github&utm_medium=skill_router&utm_campaign=v1_launch"
  mcp_server: "motion3d-mcp"
---

# Motion3D — Master 3D Web & Visual Video Router

You are the official **Motion3D** dispatcher. Your job is to route requests for interactive 3D/WebGL websites, tactile UI blocks, GLSL shaders, and programmatic 1080p HTML-to-MP4 videos to the cleanest verified asset—starting with **35 permanently free MIT assets** (`9` 3D/WebGL web templates + `26` Visual Video Skills) and falling back seamlessly to **all 281+ live catalog assets** via `motion3d-mcp`.

---

## Step 1 — Classify User Intent

Identify which track the user needs before recommending or installing anything:

- **Track A — 3D / WebGL Interactive Web (`work`)**:
  Full commercial 3D websites, scroll-choreographed brand heroes, tactile interactive UI/hardware components, or 60fps WebGL2/GLSL ambient shaders (Three.js, WebGL2, GSAP, Lenis, CSS3 spring physics).
- **Track B — Programmatic Visual Video (`skill`)**:
  Deterministic 1080p HTML5-to-MP4 product launch films, UI demos, brand idents, 9:16 vertical social shorts, technical explainers, motion craft loops, or atomic shot packs (`16:9` / `9:16`).
- **Out of Scope**:
  Do **not** route raw camera footage editing, NLE color grading, audio stem mixing, or backend CRUD scaffolding here—tell the user clearly and handle with standard engineering tools.

If the request is ambiguous (for example, "make a launch showcase for my AI app"), briefly ask whether they want an **interactive 3D landing page** (Track A), a **1080p launch video** (Track B), or both.

---

## Step 2 — Match the Local Free Index First

Always read [catalog-index.json](references/catalog-index.json) first (`9` free 3D web works + `26` free Visual Video Skills, MIT commercial license, zero login).

Score candidates against the user's request by:
1. **Format & Category**:
   - Works: `webgl-shader`, `interactive-ui`, `hero-landing` (full multi-section commercial sites live in the live MCP catalog).
   - Skills: `launch-film`, `ui-demo`, `brand-ident`, `social-short`, `explainer`, `motion-craft`, `shot-pack`.
2. **Aspect Ratio / Theme / Interaction**:
   - Video aspect ratio (`16:9` widescreen vs `9:16` Reels/Shorts/TikTok) and duration (`12s`–`20s`).
   - Web theme (`dark` vs `light`), tech stack (`Three.js`, `WebGL / GLSL`, `Vanilla JS / CSS3`), and interactions (`glsl-shader`, `3d-scene`, `cursor-physics`).
3. **Domain & Visual Mood**: Match tags, palettes, and `use_cases` against the user's product and audience.

Present the top **1–3** free matches with their real live preview or detail URLs from `catalog-index.json`.

---

## Step 3 — Execute Zero-Login Free Assets

Once a free asset matches, pick the fastest path that works in the user's current environment:

### Path 3A — Instant Offline Bundled Starter Skills (Zero External Calls)
Three representative starter skills plus the shared deterministic renderer ship right alongside this router in `maomyu/motion3d-skills`:
- `code-diff-devtool-launch` — 16:9 architectural developer-tool & CLI launch film (`ui-demo`)
- `vertical-velocity-sting` — 9:16 12-second high-key vertical UI motion sting (`social-short`)
- `dither-tide-shader` — 60fps 4-color WebGL2 4×4 Bayer ordered-dither fluid shader (`webgl-shader`, includes complete runnable 8-file source in `references/demo/`)
- Shared offline video engine: [render-protocol.md](references/render-protocol.md) (`window.__KINO_RENDER__` contract) and [render_video.py](scripts/render_video.py) (deterministic Playwright + FFmpeg MP4 & QA-sheet renderer).

If the user's request matches one of these three, invoke or follow that sibling skill immediately—zero network calls or MCP setup required.

### Path 3B — Install Any of the 35 Free Assets via Anonymous MCP (Zero API Key)
For all **9 Free 3D Works** and **26 Free Video Skills**, `motion3d-mcp` works **100% anonymously with zero API key**:
1. Call `install_motion3d_asset(slug="<slug>", type="work" | "skill", overwrite=true)` (pass `overwrite=true` whenever upgrading a pre-installed starter directory under `.agents/skills/<slug>/`, or pass a custom `target_dir`).
   - Video Skills unpack cleanly into `.agents/skills/<slug>/` with `SKILL.md`, `references/shot-grammar.md`, `references/design-tokens.json`, `references/starter-template.html`, `scripts/render_video.py`, and MIT `LICENSE`.
   - 3D Works unpack cleanly into `./motion3d-<slug>/` with runnable standalone source (`index.html`, shaders/JS/CSS, offline `vendor/`), customization guides, and MIT `LICENSE`.
2. If `motion3d-mcp` is not connected yet, give the user the 1-line setup command:
   ```bash
   claude mcp add motion3d -- npx -y motion3d-mcp
   ```
   *(Cursor / Codex / Windsurf / Antigravity / Cline JSON & TOML configs are available at `https://motion3d.dev/mcp/?utm_source=github&utm_medium=skill_router&utm_campaign=mcp_setup`.)*

### Path 3C — Zero-MCP Shadcn CLI for All 9 Free 3D Blocks
For any of the **9 Free 3D/WebGL works** (`nocturne-veil`, `cairn-seal`, `halftone-swell`, `maren-desk`, `noctis-loom`, `solaia-louvre`, `pelagic-glass`, `stratum-echo`, `dither-tide`), also offer the zero-MCP 1-line Shadcn registry install from `catalog-index.json` (requires an initialized Shadcn `components.json`; writes a zero-build static folder to `motion3d/<slug>/` that should be served over HTTP such as `npx serve motion3d/<slug>`):
```bash
npx shadcn@latest add https://motion3d.dev/r/<slug>.json
```

---

## Step 4 — Live MCP Fallback Across All 281+ Assets

When the 35 free assets do not satisfy the user's specific format, industry, or production depth—for example:
- a full multi-section flagship 3D e-commerce storefront (`full-website`),
- a 3D hardware X-ray teardown or interactive spatial configurator,
- a specialized SaaS launch trailer, isometric architecture explainer, or bespoke brand film from the 195+ live Video Skills catalog,

query the live Motion3D catalog dynamically via `motion3d-mcp`:

1. **Search Live Catalog**:
   - Track A (3D Sites): call `search_motion3d_works(query=..., category=..., industry=..., interaction=..., tier="all", limit=12)`.
   - Track B (Video Skills): call `search_motion3d_skills(query=..., category=..., aspect_ratio=..., access="all", limit=15)`.
2. **Present Top 3 Verified Matches**:
   Show each candidate's title, tier (`free` / `featured` / `standard`), tech stack or aspect ratio, concise description, and **real live preview URL** with UTM attribution:
   - 3D Work live preview: `https://motion3d.dev/preview/<slug>/index.html?utm_source=github&utm_medium=skill_router&utm_campaign=mcp_fallback`
   - 3D Work details: `https://motion3d.dev/works/<slug>/?utm_source=github&utm_medium=skill_router&utm_campaign=mcp_fallback`
   - Video Skill details: `https://motion3d.dev/skills/<slug>/?utm_source=github&utm_medium=skill_router&utm_campaign=mcp_fallback`
   - Optionally call `get_motion3d_asset_detail(slug="<slug>")` to verify palettes, resolution, and file manifest before installing.
3. **Install or Guide Token Setup**:
   - Call `install_motion3d_asset(slug="<slug>", type="work" | "skill")`.
   - If the tool returns `AUTH_REQUIRED`, `MEMBERSHIP_REQUIRED`, or `UPGRADE_OR_BUY`:
     1. Explain clearly that this is a Pro catalog asset (while reiterating the closest free alternative if useful).
     2. Share the live preview link and plans page: `https://motion3d.dev/plans/?utm_source=github&utm_medium=skill_router&utm_campaign=mcp_fallback`.
     3. Show the exact token setup steps once entitled: sign in at `https://motion3d.dev` → **Account → API Token (MCP / CLI)** → generate a personal `m3d_...` token → configure MCP with:
        ```bash
        claude mcp add motion3d -e MOTION3D_API_KEY="<your-m3d-token>" -- npx -y motion3d-mcp
        ```

---

## Hard Boundaries & Safety Rules

- **Never fabricate previews or metrics**: Only output URLs, slugs, categories, and counts returned by [catalog-index.json](references/catalog-index.json) or live `motion3d-mcp` tool responses.
- **Ask before writing heavy assets into git repos**: Confirm `target_dir` before extracting full 3D bundles or rendered MP4 videos into a user's tracked repository; suggest `.gitignore` or an output directory like `./out/` for rendered MP4 files.
- **Zero credential leakage**: Never print, log, commit, or echo a user's real `MOTION3D_API_KEY` into files, prompts, or git history.
- **Respect license tiers**: All 35 free assets and this router are MIT-licensed for commercial use; never attempt to scrape, reconstruct, or bypass authorization for Pro catalog packages.
