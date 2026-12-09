# AGENTS.md — Instructions for Coding Agents (Cursor, Codex, Antigravity, OpenClaw, Cline)

This repository ships **Motion3D Skills v3.2**: **12 self-contained MIT Agent Skills** covering **Three.js WebGPU + TSL**, **Tri-Delivery 4K 60fps Cinema + Interactive Heroes + AI-Video Control Masters (`--pass beauty|clay|depth|normal`)**, **AI GLB (`40MB → ~1MB`) Compression**, **Neural Cloth Physics (NeDO WGSL + WebGL2 XPBD)**, **WebGL2 60fps Craft**, and **deterministic HTML-to-MP4 Video Skills** from Motion3D (`https://motion3d.dev`).

## Connection & Discovery

- **Remote Streamable HTTP MCP (recommended, zero install)**: `https://mcp.motion3d.dev/mcp`
  - Anonymous access searches all **`417+` live assets** (`108` 3D web blueprints + `309` Visual Video Skills) and retrieves free downloads for **26 free `@motion3d` Shadcn blocks** (`12` free works + `14` free TSL blocks), **8 MIT craft/pipeline skills**, **11 free browser 3D tools** (incl. `/tools/3d-camera-previs/` & `/tools/4k-cinema-recorder/`), **18 ComfyUI Three.js r180+ camera shot scripts**, and `41+` free Video Skills.
  - Optional Pro header: `Authorization: Bearer m3d_...`
- **Local Stdio MCP (`motion3d-mcp@2.0.0`, auto-extracts ZIPs to disk)**: `npx -y motion3d-mcp`
- **Zero-MCP Shadcn CLI (all 26 free `@motion3d` blocks)**: `npx shadcn@latest add https://motion3d.dev/r/<slug>.json`

## Working Inside This Repo

0. **First-Run Onboarding**: When a new user asks *"how does this work / test it / 刚装好怎么用"*, skip jargon and offer visual demos (`stratum-echo`, `threejs-dual-cinema`, `neural-cloth-physics`, or `turbine-cutaway-exploded-view`) so they see 60fps output within 60 seconds.
1. Run `npm run dev` to preview all bundled starters over local HTTP (ES modules and WebGL2/WebGPU shaders require HTTP, never `file://`). Run `npm run verify` to validate all 12 skills and zero-CDN compliance.
2. Follow `skills/threejs-60fps-craft/SKILL.md` (v3.0) on every 3D edit: `DPR <= 2`, hard `cancelAnimationFrame` / `setAnimationLoop(null)` on `document.hidden` & `kino:pause`, `<= 220 KB gz` WebGPU/TSL initial bundle (never eager `three.webgpu.nodes.js` `458.6 KB gz`), `await renderer.init()`, and mandatory WebGL2 fallback for Compute shaders.
3. For Video Skills and Dual Cinema, preserve `window.__KINO_RENDER__ = { width, height, fps, duration, seek(t) }` with `max_diff === 0` and verify with `--qa-sheet` before full 1080p/4K MP4 export.
4. Respect licensing boundaries: all code in this repo is **MIT** (with Apache-2.0 NOTICE in `skills/neural-cloth-physics/references/THIRD_PARTY_NOTICE.txt`); full Pro blueprints follow `https://motion3d.dev/licensing/`.
