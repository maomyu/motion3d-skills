# AGENTS.md — Instructions for Coding Agents (Cursor, Codex, Antigravity, OpenClaw, Cline)

This repository ships MIT-licensed, offline-ready **3D/WebGL2 web blueprints** and **deterministic HTML-to-MP4 Video Agent Skills** from Motion3D (`https://motion3d.dev`).

## Connection & Discovery

- **Remote Streamable HTTP MCP (recommended, zero install)**: `https://mcp.motion3d.dev/mcp`
  - Anonymous access searches all **382 live assets** (86 3D web blueprints + 296 Video Skills) and retrieves signed download links + CLI commands for all **46 permanently free MIT assets**.
  - Optional Pro header: `Authorization: Bearer m3d_...`
- **Local Stdio MCP (auto-extracts ZIPs to disk)**: `npx -y motion3d-mcp`
- **Zero-MCP Shadcn CLI (for all 9 free 3D/WebGL blocks)**: `npx shadcn@latest add https://motion3d.dev/r/<slug>.json`

## Working Inside This Repo

1. Run `npm run dev` to preview bundled starters locally over HTTP (WebGL2 ES modules and GLSL shaders require HTTP, not `file://`).
2. Follow the exact `SKILL.md` in the target skill folder (`skills/<name>/SKILL.md`) before modifying starter files.
3. For Video Skills, preserve the `window.__KINO_RENDER__ = { width, height, fps, duration, seek(t) }` contract so `scripts/render_video.mjs` (Node 22+ Chrome CDP + FFmpeg) and `scripts/render_video.py` (Playwright + FFmpeg) remain 100% deterministic.
4. Always run a `--qa-sheet` check before rendering a full 1080p MP4.
5. Respect licensing boundaries: all code in this repo is **MIT** (free for commercial client handoff); full Pro blueprints follow `https://motion3d.dev/licensing/`.
