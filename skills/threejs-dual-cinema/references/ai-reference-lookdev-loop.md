# AI-Reference Look-Dev Loop (WebGPU / TSL Edition)

> Adapted from the MIT methodology of `michaelheina/threejs-cinematic-skill-for-agents` (`Copyright (c) 2026 Michael Heina`), rewritten strictly for Motion3D's Three.js r187+ WebGPU/TSL offline-vendored pipeline (zero `onBeforeCompile` patches, zero external CDN links).

---

## Why Use Image-to-Image As an Art Director (Not a Video Generator)?

Generative video models warp logos, melt typography, and shift camera geometry every time you change a line of copy. Instead, keep **100% deterministic 3D geometry & crisp DOM/WebGL typography in Three.js**, and use image-to-image models **strictly as an automated cinematography critic** during Look-Dev.

---

## The 4-Step Closed Loop (Optional Phase 3.5)

### Step 1 — Export 4–5 Deterministic Keyframes
Capture exact frames across the shot timeline using `--stills-dir` (or `render-4k-mp4.mjs --qa-sheet`):
```bash
node skills/threejs-dual-cinema/references/render-4k-mp4.mjs \
  scene.html --stills-dir out/lookdev-v1 --still-times 0.8,3.6,6.8,10.2
```

### Step 2 — Repaint Stills As Live-Action Film Frames (Composition Locked)
Send each rendered frame to 1–2 image-to-image models with a composition-locked cinematography prompt:
> *"Repaint this exact frame as a live-action 65mm film still shot on ARRI Alexa 65 with anamorphic prime lenses and Kodak Vision3 500T film stock. Preserve the exact camera angle, horizon line, framing, and object silhouettes. Upgrade only atmospheric light, shadow temperature, ground contact shadows, surface weathering, and optical lens bokeh."*

### Step 3 — Run the Structured 5-Dimension Diff Audit
Place `Three.js Render | Repaint A | Repaint B` side-by-side and record concrete, code-actionable deltas across **all 5 visual dimensions**:

| # | Visual Dimension | Typical Game-Engine Defect in Raw Three.js | Target Live-Action Film Fix (WebGPU / TSL) |
|---|---|---|---|
| **1** | **Lighting & Atmosphere** | Hand-tinted uniform orange/blue lights; flat cardboard horizon | Compute sun tint from Rayleigh + Mie atmospheric transmittance by elevation (`12°–15°`); add distance aerial perspective haze & volumetric skylight shafts |
| **2** | **Cool Shadows / Warm Highlights** | Global sepia/warm filter turning shadows muddy brown | Split-tone TSL grade: push shadows subtly toward cool slate-cyan while keeping direct highlights warm ivory + gently lifted film black toe |
| **3** | **Contact Grounding** | Floating products/vehicles detached from ground | Inject `XeGTAONode` via `builtinAOContext` (indirect only!), `RectAreaLightShadow` softbox penumbra, and baked plinth `ContactOcclusion` |
| **4** | **Surface Weathering & Micro-Detail** | Sterile uniform plastic albedo & blinding razor highlights | Add TSL `mx_noise_float` panel seams, roughness variation, subtle vertical grime/streaks, and a soft-knee metallic glint clamp (`<= 14.0`) |
| **5** | **Foreground Depth & Lens Optics** | Razor-sharp distracting foreground polygons | Use shallow oval anamorphic bokeh DoF, rack focus in dioptres (`1/d`), and subtle edge halation/vignette |

### Step 4 — Write Diffs Back Into WebGPU/TSL Code & Run Dual Gates
1. Implement the 5-dimension fixes using clean `three/tsl` nodes (`colorNode`, `roughnessNode`, `emissiveNode`, `RenderPipeline` nodes — **NEVER** `material.onBeforeCompile` string replacement).
2. Re-verify BOTH static and dynamic quality:
   ```bash
   # 1. Determinism check (must be max_diff === 0)
   node skills/threejs-dual-cinema/references/render-4k-mp4.mjs scene.html --verify-determinism

   # 2. Temporal flicker & highlight-shimmer regression gate (24-48 stepped frames)
   node skills/threejs-dual-cinema/references/render-4k-mp4.mjs scene.html \
     --flicker-audit out/flicker-heatmap.png --flicker-frames 32
   ```
3. Repeat 1–2 rounds until the Three.js render holds its own beside the repainted stills at 60fps.
