---
name: dither-tide-shader
description: "Build or install Dither Tide, a 60fps WebGL2 4x4 Bayer ordered-dither fluid shader in a 4-color thermal risograph palette via bundled offline React/vanilla source or Shadcn CLI. Use when adding a tactile generative shader background or hero; not for multi-section full sites."
license: MIT
metadata:
  author: Motion3D
  version: "2.1.0"
  pillar: scenes-shaders
  category: webgl-shader
  industry: studio-portfolio
  difficulty: beginner
  capabilities:
    - cursor-physics
  tier: free
  live_demo: "https://motion3d.dev/preview/dither-tide/?clean=1"
  page_url: "https://motion3d.dev/works/dither-tide/"
  shadcn_registry: "https://motion3d.dev/r/dither-tide.json"
---

# Dither Tide — 4-Color Ordered Bayer Dither Fluid Shader

> **Outcome:** Drop in a 60fps full-viewport WebGL2 generative artwork—two-stage domain-warped 4D Simplex fluid quantized through a screen-locked **4×4 Bayer ordered dither matrix** onto an exact **4-color thermal-risograph palette**, looping seamlessly every **10.0s** with zero external dependencies.
> **Out of Scope:** Multi-section full sites, smooth gradient backgrounds, or blurred halftone overlays.

---

## 1. Fastest Offline Install Paths

```bash
# 1. Instant offline vanilla static demo (zero build, 8 files inside references/demo/)
npx serve references/demo

# 2. Shadcn CLI (for React / Next.js projects with components.json)
npx shadcn@latest add https://motion3d.dev/r/dither-tide.json
```

For React/Next.js without Shadcn, copy [`references/react/DitherTideCanvas.tsx`](references/react/DitherTideCanvas.tsx) directly—both GLSL shaders are inlined with `ResizeObserver`, pointer ripples, `prefers-reduced-motion`, and clean unmount disposal.

---

## 2. Exact 4-Stop Quantized sRGB Palette

Hardcode these exact sRGB stops with **zero tone mapping, zero gamma washout, and zero smooth alpha gradients** (never per-channel RGB dithering):

| Stop | Name | Hex | GLSL `vec3` | Scalar Role |
|---|---|---|---|---|
| `0` | Obsidian Void | `#0C0C0D` | `vec3(0.047, 0.047, 0.051)` | `0.00` — deep vortex troughs (~10%) |
| `1` | Electric Ultramarine | `#3D2AFE` | `vec3(0.239, 0.165, 0.996)` | `0.33` — dominant mid-low currents (~40%) |
| `2` | Blaze Vermilion | `#FD5920` | `vec3(0.992, 0.349, 0.125)` | `0.67` — fiery mid-high ridges (~35%) |
| `3` | Warm Bone | `#F2EEE5` | `vec3(0.949, 0.933, 0.898)` | `1.00` — incandescent core blooms (~15%) |

---

## 3. Non-Negotiable Aesthetic & 60fps Guardrails

- **Screen-Locked Crisp Dots:** Every transition MUST occur strictly through sharp square `4×4` Bayer cells (`antialias: false`, `depth: false`, `alpha: false`)—zero blurred gradients or green/cyan fringes.
- **Seamless 10.0s Loop:** Drive the 4D Simplex `zw` coordinates on a circle (`cos(theta), sin(theta)`)—never ping-pong `sin(t)` reversal.
- **Hero Legibility:** When overlaying headlines, place a clean high-contrast `#F2EEE5` / `#0C0C0D` scrim or solid backing behind display copy so halftone dots never degrade contrast.
- **60fps Hygiene:** Clamp `DPR <= 2`, resize via `ResizeObserver`, hard-stop `requestAnimationFrame` on `document.hidden`, slow to `0.15×` under `prefers-reduced-motion: reduce`, handle `webglcontextlost`/`restored`, and keep GPU frame time `< 4ms`.

---

## 4. Visual Acceptance Checks

- At `400%` zoom, only the 4 exact hex stops appear in crisp square `4×4` Bayer patterns (zero green/cyan or blurred pixels).
- Seamless loop across `09.9s → 00.0s` with isotropic swirls across both ultrawide desktop and `390×844` vertical mobile viewports.

---

## 5. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/shader-spec.md`](references/shader-spec.md) | Complete GLSL DPR cell-grid math, 4D Simplex loop, domain-warp formulas, and React usage example |
| [`references/react/DitherTideCanvas.tsx`](references/react/DitherTideCanvas.tsx) | Self-contained `'use client'` WebGL2 React component with inlined shaders |
| [`references/demo/index.html`](references/demo/index.html) | Complete 8-file offline vanilla WebGL2 implementation |
