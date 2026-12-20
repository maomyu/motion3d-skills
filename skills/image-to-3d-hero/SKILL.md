---
name: image-to-3d-hero
description: "Turn any static product image, illustration, or logo into a 60fps standalone offline WebGL2 2.5D parallax depth-map hero with mouse-tracking specular lighting, Sobel normal relief, and a 3D perspective tilt stage. Ships a zero-dependency runnable HTML template with procedural fallback artwork, drag-drop image/depth upload, and automatic synthetic depth fallback. Use when elevating static visuals into tactile 3D heroes; not for multi-mesh CAD scenes."
license: MIT
metadata:
  author: Motion3D
  version: "2.1.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: beginner
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - depth-map
    - parallax-hero
    - webgl2
    - 2.5d-shader
    - image-to-3d
    - specular-lighting
---

# Image to 3D Hero — Offline WebGL2 2.5D Parallax & Specular Stage

> **Outcome:** Turn any flat product photo, illustration, or emblem into a zero-dependency **60fps WebGL2 2.5D parallax hero** combining 8-step parallax occlusion, real-time Sobel normal reconstruction, cursor-tracked Blinn-Phong specular + Fresnel rim lighting, and damped CSS 3D tilt (`<= 6°`).
> **Out of Scope:** Full 360° multi-mesh CAD inspection or skeletal character animation.

---

## 1. Fastest Offline Execution (Zero Build, Zero CDN)

```bash
cp references/depth-parallax-hero-template.html ./hero-25d.html
npx serve .
```

- **Instant Demo:** Boots with procedural studio hardware artwork + mathematically matched depth map so parallax, specular sheen, and 3D tilt are immediately verifiable.
- **Custom Drop-In:** Drag-and-drop any local PNG/JPG/WebP color image + optional grayscale depth map (auto-synthesizes a local radial/Sobel depth map in `< 25ms` if omitted), or inline paths/data URIs inside `HERO_CONFIG`.

---

## 2. Depth Map Authoring & Zero-Halo Guardrails

| Rule | Hard Spec | Reason |
|---|---|---|
| **Depth Polarity** | `#FFFFFF` (`1.0`) = closest foreground; `#000000` (`0.0`) = farthest background | Matches mid-plane occlusion (`depth - 0.5`) |
| **Edge Feathering** | Apply `4px–8px` Gaussian blur to the **depth map only** (never the color image) | Eliminates jagged "rubber tearing" halos along steep edges |
| **Safe Parallax Range** | Keep `depthStrength` in `0.018 – 0.045` (`1.8%–4.5%` UV width) | Above `0.06` exposes stretched pixels behind foreground silhouettes |
| **Resolution & Codec** | Depth can be `0.5×` color resolution; export color via `cwebp -q 95 -m 6 -sharp_yuv` and depth lossless PNG / `cwebp -lossless` | Prevents 8×8 compression blocks from corrupting Sobel surface normals |

### Depth Generation Options (100% Offline)
1. **Built-In Browser Heuristic:** Drop any image without a depth file (`< 25ms` Canvas2D synthesis).
2. **Manual Depth Matte (Logos/UI):** Layer grayscale `#181818` background → `#707070` plinth → `#EAEAEA` hero → `#FFFFFF` rim, then blur `6px`.
3. **Local Monocular Depth Model (Complex Photos):** Export 8/16-bit grayscale PNG locally, apply `5px` blur, wire into `HERO_CONFIG.depthSrc`.

---

## 3. Optical Shader Pipeline & Performance Contract

- **Shader Stack:** 8-step parallax occlusion marching around mid-plane (`depth - 0.5`), real-time 8-neighbor Sobel tangent-space normal reconstruction, cursor-tracked Blinn-Phong specular + Fresnel rim, and damped CSS 3D stage tilt (`<= 6°`).
- **60fps Hygiene:** Clamp `DPR <= 2`, use framerate-independent damping (`1 - Math.exp(-8 * dt)`), and mark pointer listeners `{ passive: true }`.
- **Hard Suspension:** Cancel `requestAnimationFrame` on `document.hidden` and `kino:pause` (resetting `lastNow` on resume).
- **Accessibility & Offline Purity:** Honor `prefers-reduced-motion: reduce` (freeze at neutral hero pose while preserving crisp lighting), handle `webglcontextlost`/`restored`, and keep zero external network calls or CDNs.

### Pre-Ship Visual Gate
- [ ] Zero halo "rubber tearing" around foreground edges at max tilt (`depthStrength <= 0.045`).
- [ ] Clean framing and zero horizontal overflow at `1440×900` desktop and `390×844` mobile.
- [ ] `0` console errors and `0` idle `rAF` callbacks when backgrounded.

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/depth-parallax-hero-template.html`](references/depth-parallax-hero-template.html) | Complete standalone offline WebGL2 2.5D hero with procedural demo, drag-drop uploader, 4 lighting presets, and live HUD |
| [`references/lighting-recipes.md`](references/lighting-recipes.md) | 4 curated lighting recipes (`Obsidian Rim`, `Porcelain Daylight`, `Amber Foundry`, `Cobalt Studio`) with GLSL uniform tables |
