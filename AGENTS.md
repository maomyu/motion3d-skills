# AGENTS.md — Instructions for Coding Agents (Cursor, Codex, Antigravity, OpenClaw, Cline)

This repository ships **Motion3D Skills v3.4** (Taxonomy `v2.1.0`): **13 self-contained MIT Agent Skills** covering **Three.js WebGPU + TSL**, **Tri-Delivery 4K 60fps Cinema + Interactive Heroes + AI-Video Control Masters (`--pass beauty|clay|depth|normal`, `--flicker-audit`, optional pure-MIT `animejs@^5.0.1`)**, **Cinema Breakdown Reels (`cinema-breakdown-reel`)**, **AI GLB (`40MB → ~1MB`) Compression + `.bake` Studio Radiosity**, **Neural Cloth Physics (NeDO WGSL + WebGL2 XPBD)**, **WebGL2/WebGPU 60fps Craft (`GPUTierDetector` + 40-point checklist)**, and **deterministic HTML-to-MP4 Video Skills** from Motion3D (`https://motion3d.dev`).

## Connection & Discovery

- **Remote Streamable HTTP MCP (recommended, zero install)**: `https://mcp.motion3d.dev/mcp`
  - Powered by **`motion3d-mcp@2.6.0` (17 local stdio tools / 13 remote HTTP tools)**: includes 0-credit Brand DNA extraction (`extract_brand_dna`), on-demand granular inspection (`list_asset_files`, `read_asset_file`), cross-framework planner (`compose_motion3d_plan`), universal `--mobile-qa` + `--sheet` + `--offline` verification (`get_verify_checklist`), Remote `get_motion3d_install_package` (Local Stdio exposes `install_motion3d_asset` + 4 local BT.709 Video MCP tools `video_list_styles`, `video_setup_runtime`, `video_render_short`, `video_check_job`).
  - Anonymous access searches all **`428+` live assets** (`119` 3D web blueprints across `40 websites / 35 sections / 16 components / 28 scenes-shaders` + `309` Visual Video Skills) and retrieves free downloads for **26 free `@motion3d` Shadcn blocks** (`12` free works + `14` free TSL blocks), **8 MIT craft/pipeline skills**, unified **`/studio/`** + **2-step AI Connect (`/studio/?mode=ai`)** + **11 free browser 3D tools** (incl. `/tools/3d-camera-previs/` & `/tools/4k-cinema-recorder/` with default CFR H.264 MP4), **18 ComfyUI Three.js r180+ camera shot scripts**, and `41` free Video Skills.
  - Legacy personal token header: `Authorization: Bearer m3d_...`
- **Local Stdio MCP (`motion3d-mcp@2.6.0`, 17 tools, auto-extracts ZIPs to disk)**: `npx -y motion3d-mcp` (or double-click `motion3d-mcp-v2.6.0.mcpb` in Claude Desktop)
  - **7 CLI subcommands**: `npx motion3d-mcp setup <agent>`, `setup-video`, `login`, `activate <m3d_token>`, `status`, `logout`, `verify <dir> [--mobile-qa --sheet out.png --offline]`.
- **Zero-MCP Shadcn CLI (all 26 free `@motion3d` blocks)**: `npx shadcn@latest add https://motion3d.dev/r/<slug>.json`
- **Live Preview URL Rule**: All **119+ public 3D works** (12 free MIT + 107 Pro) expose open watermark-free fullscreen previews at `https://motion3d.dev/preview/<slug>/?clean=1` (prefer `clean_preview_url` returned by MCP). Commercial Pro source packages (`/_pkg/pro/*`) remain strictly auth-protected and require valid entitlement.

## Account and delivery

Use OAuth 2.1 in supported remote hosts. On Stdio use `npx motion3d-mcp login` or `npx motion3d-mcp login --device`. Read `get_account_entitlements` with no arguments for the plan and trial allowance, or with both `type` and `slug` for the current asset decision. AI Connect turns green after a paired, nonempty `list_motion3d_tools` or `search_motion3d_works` result.

Treat `locked_preview` as preview-only. Show its modules, slots, color swatches and returned actions, via the MCP Apps card or equivalent text. For Pro works offer the returned direct `/buy/work/<slug>/` link at **$7.20 / ¥49.90**. Pro video skills require membership. A signed-in free account may explicitly claim one reviewed Pro work study per Shanghai calendar month. Retry a purchased installation after the entitlement is granted.

Use the commercial releases feed for version and industry discovery. The owner's certificate library records the client's project alias and asset version. Members can share approved rendering output through expiring, revocable private brand review links. [AI Connect](https://motion3d.dev/studio/?mode=ai) · [Versioned releases](https://motion3d.dev/api/v2/releases/whats-new)

## Working Inside This Repo

0. **First-Run Onboarding**: When a new user asks *"how does this work / test it / 刚装好怎么用"*, skip jargon and offer visual demos (`stratum-echo`, `threejs-dual-cinema`, `neural-cloth-physics`, or `turbine-cutaway-exploded-view`) so they see 60fps output within 60 seconds.
1. Run `npm run dev` to preview all 7 bundled starters over local HTTP (ES modules and WebGL2/WebGPU shaders require HTTP, never `file://`). Run `npm run verify` to validate all 13 skills and zero-CDN compliance.
2. Follow `skills/threejs-60fps-craft/SKILL.md` (v3.1, 40-point checklist) on every 3D edit: `GPUTierDetector` 4-tier scaling, `DPR <= 2`, hard `cancelAnimationFrame` / `setAnimationLoop(null)` on `document.hidden` & `kino:pause`, `<= 220 KB gz` WebGPU/TSL initial bundle (never eager un-treeshaken `three.webgpu.js + three.tsl.js` `464.8 KB gz`), `await renderer.init()` + `await renderer.compileAsync()`, and mandatory WebGL2 fallback for Compute shaders.
3. For Video Skills and Dual Cinema, preserve `window.__KINO_RENDER__ = { width, height, fps, duration, seek(t) }` with `max_diff === 0` and verify with `--qa-sheet` and `--flicker-audit` (`scripts/render_video.mjs` or `render-4k-mp4.mjs`) before full 1080p/4K MP4 export. Never install or reference commercial `@animatorkit/editor` (only pure-MIT `animejs@^5.0.1` is allowed).
4. Respect licensing boundaries: all code in this repo is **MIT** (with Apache-2.0 NOTICE in `skills/neural-cloth-physics/references/THIRD_PARTY_NOTICE.txt`); full Pro blueprints follow `https://motion3d.dev/licensing/`.
