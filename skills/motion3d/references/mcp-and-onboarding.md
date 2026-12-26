# Motion3D Onboarding Playbook, Taxonomy Details & `motion3d-mcp@2.5.0` Tool Reference

Detailed onboarding steps, orthogonal Taxonomy v2.1 facets, and full 16 local / 12 remote tool MCP parameter signatures migrated from `motion3d/SKILL.md`.

---

## 1. First-Run "60-Second Wow" Onboarding

Trigger whenever a user just installed Motion3D and asks an exploratory question (*"怎么用 / 刚装好 / demo / what can motion3d do?"*):

1. **Never dump a dry wall of taxonomy tables or 428+ slugs.** Let the user see a real 60fps 3D visual or 6-frame storyboard within 60 seconds using zero API key.
2. **Offer 4 immediate free MIT experiences:**
   - **Option 1 (30s · 3D Crystal Hero):** Install `stratum-echo` into `./motion3d-demo` (or `npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json`) and launch local HTTP preview (`node scripts/motion3d_cli.mjs preview ./motion3d-demo` or `npx serve ./motion3d-demo` — never double-click `index.html`).
   - **Option 2 (15s · Dual-Output 4K Cinema + Interactive Hero):** Run `threejs-dual-cinema` (`references/dual-cinema-starter.html` / `--qa-sheet out/qa.png`) or `cinema-breakdown-reel` (18s architectural process breakdown).
   - **Option 3 (15s · 3D Hardware Exploded Cutaway Film):** Install `turbine-cutaway-exploded-view` and render `./out/demo_qa.png` (~7s) before exporting Ultra HD MP4.
   - **Option 4 (15s · WebGPU TSL / Neural Silk / AI GLB Optimizer):** Launch `webgpu-tsl-blocks`, `neural-cloth-physics`, or `ai-glb-to-webgpu`.
3. **If the user says "just show me the coolest one right now":** Immediately install `turbine-cutaway-exploded-view` (or run `threejs-dual-cinema` / `stratum-echo` for websites), render `./out/demo_qa.png`, display the real preview, and ask whether to swap in their brand copy.

---

## 2. Taxonomy v2.1 Orthogonal Facets & Browser Tools

- **8 Business Industries:** `ai-tech`, `saas-fintech`, `ecommerce-dtc`, `luxury-fashion`, `studio-portfolio`, `architecture-travel`, `automotive-hardware`, `culture-food-media`.
- **9 Orthogonal Capabilities:** `3d-object`, `scroll-choreography`, `cursor-physics`, `configurator-cart`, `live-controller`, `audio-reactive`, `webgpu-tsl`, `soft-body-cloth`, `gaussian-splatting`.
- **Renderer:** `webgpu-tsl` | `webgl2` · **Difficulty:** `beginner` | `intermediate` | `advanced` · **Themes:** `dark` | `light` | `editorial-color`.
- **Unified `/studio/` & 11 Free Browser Tools:**
  - [Unified Studio & AI Connect](https://motion3d.dev/studio/?mode=ai) · [3D Camera Pre-vis](https://motion3d.dev/tools/3d-camera-previs/) · [4K Cinema Recorder](https://motion3d.dev/tools/4k-cinema-recorder/) · [Neural Cloth Hero Lab](https://motion3d.dev/tools/neural-cloth-hero-lab/) · [3DGS Splat Portal](https://motion3d.dev/tools/3dgs-portal-hero-builder/) · [GLB Viewer & Compressor](https://motion3d.dev/tools/glb-viewer-and-compressor/) · [WebGL Hero Generator](https://motion3d.dev/tools/webgl-hero-generator/) · [3D Showcase Mockup](https://motion3d.dev/tools/3d-showcase-mockup/) · [VFX Flipbook Generator](https://motion3d.dev/tools/vfx-flipbook-generator/) · [3D Product Configurator](https://motion3d.dev/tools/3d-product-configurator-builder/) · [Shopify 3D Embed](https://motion3d.dev/tools/shopify-3d-embed-generator/) · [3D E-Commerce TCO Calculator](https://motion3d.dev/tools/3d-ecommerce-tco-calculator/).

---

## 3. All 26 Free MIT `@motion3d` Shadcn Blocks

- **12 Free 3D / WebGL Works:** `neural-silk-hero`, `stratum-echo`, `dither-tide`, `halftone-swell`, `pelagic-glass`, `noctis-loom`, `nocturne-veil`, `solaia-louvre`, `cairn-seal`, `maren-desk`, `stride-carbon-runner`, `tactile-3d-dock`.
- **14 Free WebGPU/TSL Blocks:** `tsl-liquid-glass-card`, `tsl-fast-gtao-stage`, `tsl-chromatic-bloom-hero`, `tsl-curl-fluid-compute`, `tsl-holographic-foil`, `tsl-noise-dissolve`, `tsl-volumetric-godrays`, `tsl-ripple-refraction`, `tsl-softbox-shadow`, `tsl-newton-ssr`, `tsl-taau-upscaler`, `tsl-motion-blur`, `tsl-strand-physics`, `tsl-reaction-diffusion`.

---

## 4. `motion3d-mcp@2.5.0` — 16 Local / 12 Remote Composable Tools & Query Signatures

Connect via `npx motion3d-mcp setup <claude-code|cursor|codex|windsurf|antigravity|cline>`, double-click `motion3d-mcp-v2.5.0.mcpb` in Claude Desktop, `claude mcp add motion3d -- npx -y motion3d-mcp`, Remote Streamable HTTP `https://mcp.motion3d.dev/mcp`, or `https://motion3d.dev/studio/?mode=ai`.
**7 MCP CLI commands:** `setup`, `setup-video`, `login [--device]`, `activate <m3d_token>` (`0600` in `~/.motion3d/config.json`), `status`, `logout`, `verify <dir>`.

| # | Tool | Role |
|---:|---|---|
| 1 | `search_motion3d_works` | Search **119+** live 3D works (all with open `?clean=1` previews) by `query`, `pillar`, `category`, `industry`, `capability`, `renderer`, `theme`, `difficulty`, `tier` |
| 2 | `search_motion3d_skills` | Search **309** live Video Skills (`41` free MIT) by `query`, `skill_group`, `category`, `aspect_ratio`, `difficulty`, `access` |
| 3 | `get_motion3d_asset_detail` | Fetch full metadata, `renderer`, stack, palettes, open preview URLs (`?clean=1`), and entitlement |
| 4 | `list_asset_files` | Prefer first before full ZIP download: inspect file tree, module tags, and editable brand slots |
| 5 | `read_asset_file` | Read bounded line slices (`start_line`/`end_line`) on demand (fail-closed for unauthorized Pro assets) |
| 6 | `compose_motion3d_plan` | Compose 1–6 assets into Next.js App Router, Vite React, Vue 3, or Vanilla HTML with `three@0.187.0` & guards |
| 7 | `get_verify_checklist` | Return 10-second verification checklist + 9:16 composition lint + `npx motion3d-mcp verify` and optional static snippet check |
| 8 | `install_motion3d_asset` / `get_motion3d_install_package` | Local Stdio extracts standalone ZIP into `target_dir`; Remote HTTP returns signed 120s ZIP URL + CLI |
| 9 | `list_motion3d_tools` | List unified `/studio/` and all **11** browser-local 3D tools (`suite`: `all` \| `ecommerce` \| `webgpu-vfx`) |
| 10 | `get_shadcn_tsl_block` | List all **26** `@motion3d` Shadcn blocks (`filter`: `all` \| `tsl` \| `works`) or fetch CLI & TSX source |
| 11 | `get_camera_previs_script` | Search **18** collision-free cinema camera moves or generate runnable **ComfyUI Three.js r180+** scripts (`clay`/`depth`/`normal`) |
| 12 | `get_account_entitlements` | Read account plan/trial allowance, or pass `type` + `slug` for one asset decision (no claim consumed) |
| 13 | `video_list_styles` *(Local Stdio)* | List 4 local BT.709 Video MCP styles, remaining free trials, and local GPU/CPU readiness |
| 14 | `video_setup_runtime` *(Local Stdio)* | Diagnose local Chrome/FFmpeg/Python/ONNXRuntime stack and verify locked SHA-256 matting weights |
| 15 | `video_render_short` *(Local Stdio)* | Render local 1080p BT.709 -14 LUFS short videos with blind audio QA & non-destructive output protection (`overwrite` defaults `false`) |
| 16 | `video_check_job` *(Local Stdio)* | Poll async render stage, progress, final MP4 path, 4-frame QA sheet, and audio report |

### Canonical Search Signatures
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
  capability="3d-object" | "scroll-choreography" | "cursor-physics" | "configurator-cart"
           | "live-controller" | "audio-reactive" | "webgpu-tsl" | "soft-body-cloth" | "gaussian-splatting",
  renderer="webgpu-tsl" | "webgl2", tier="all", limit=12
)

search_motion3d_skills(
  query="...", skill_group="commercial" | "editorial-craft",
  category="launch-film" | "ui-demo" | "brand-ident" | "social-short" | "explainer" | "motion-craft" | "shot-pack",
  aspect_ratio="16:9" | "9:16" | "1:1", access="all", limit=15
)
```

---

## 5. Account, Preview URLs & Delivery Policy

- **Preview URLs:** All **119+ public 3D works** (`12` free MIT + `107` Pro) expose open watermark-free fullscreen previews at `https://motion3d.dev/preview/<slug>/?clean=1` (prefer `clean_preview_url` returned by MCP). Commercial Pro source packages (`/_pkg/pro/*`) remain strictly auth-gated.
- **Auth & Entitlements:** Use OAuth 2.1 in supported remote hosts, or `npx motion3d-mcp login [--device]` on Stdio. AI Connect turns green after a paired nonempty `list_motion3d_tools` or `search_motion3d_works` call.
- **Locked Previews:** Treat `locked_preview` as preview-only (show modules, slots, swatches, and returned actions). Direct Pro work checkout is `/buy/work/<slug>/` at **$7.20 / ¥49.90**; Pro video skills require membership; signed-in free accounts may explicitly claim one reviewed Pro work study per Shanghai calendar month.
- **Releases & Brand Review:** [AI Connect](https://motion3d.dev/studio/?mode=ai) · [Versioned releases](https://motion3d.dev/api/v2/releases/whats-new).
