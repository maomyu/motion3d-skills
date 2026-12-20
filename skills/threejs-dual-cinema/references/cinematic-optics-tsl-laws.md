# 18 Cinematic Optics & Anti-Flicker Laws (Three.js r187+ WebGPU / TSL)

> Distilled from real-world 4K cinema look-dev production lessons (MIT attribution to `michaelheina/threejs-cinematic-skill-for-agents`, `Copyright (c) 2026 Michael Heina` and `marcofugaro/three-advanced-techniques`, `Copyright (c) 2026 Marco Fugaro`), authored natively in **Three.js r187+ WebGPU / TSL** (zero legacy WebGL2 `onBeforeCompile` hacks, zero external CDNs).

---

## 1. Highlight Stability & Anti-Flicker Laws

### Law 1 — Pre-MSAA HDR Luminance Clamp (`<= 14.0`)
Tiny grazing metallic bevels can hit HDR radiance `> 200.0`, producing single-pixel white shimmering fireflies across adjacent frames even with MSAA/TAA. Clamp specular/emissive HDR radiance before resolve:
```js
import { min, vec3 } from "three/tsl";
const safeHdr = min(rawLinearColor, vec3(14.0));
```

### Law 2 — Soft-Knee Metallic Glint Cap & Grazing Damping
Instead of clipping reflections flat, compress intense specular spikes above `2.2` with a soft knee `x / (1 + x * 0.18)` and slightly raise roughness at steep grazing angles (`1 - NdotV > 0.85`) so machined metal reads as solid alloy without jagged glare.

### Law 3 — Temporal Smoothing (`0.14s`) on Anamorphic Streaks & Lens Ghosts
Screen-space anamorphic streaks flicker violently when a single bright pixel crosses a subpixel edge. Apply exponential temporal smoothing (`tau = 0.14s`) to streak intensity/threshold so lens flares breathe organically across cuts.

### Law 4 — Mandatory `--flicker-audit` Gate on High-Motion Segments
Static 6-frame QA contact sheets NEVER catch 1-frame specular strobes or motion-blur tearing. Always run `--flicker-audit` across `24–48` stepped consecutive frames in the fastest camera move and verify zero single-frame flashes (`verdict === "PASS"`).

---

## 2. Color, Lighting & Atmosphere Laws

### Law 5 — Cool Shadows / Warm Highlights Split-Tone (Never Global Sepia)
A uniform warm tint turns the whole frame muddy. Keep direct key light warm while shifting shadow troughs subtly cool slate-blue, with a gently lifted black floor (`0.015–0.025`):
```js
import { Fn, dot, vec3, smoothstep, mix } from "three/tsl";
export const splitToneFilm = Fn(([rgb]) => {
  const luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
  const shadowMask = smoothstep(0.45, 0.0, luma);
  const hiMask = smoothstep(0.45, 1.0, luma);
  const coolTint = rgb.mul(vec3(0.90, 0.96, 1.08));
  const warmTint = rgb.mul(vec3(1.06, 1.01, 0.93));
  return mix(mix(rgb, coolTint, shadowMask.mul(0.38)), warmTint, hiMask.mul(0.28)).add(vec3(0.014, 0.016, 0.02));
});
```

### Law 6 — Physical Sun Color From Elevation (Atmospheric Transmittance)
Never hand-pick arbitrary orange RGB lights for golden hour. Derive sun color from elevation angle (`12°–15°` golden hour) using Rayleigh + Mie (`×1.8`) + ozone optical depth so sky horizon and key light remain physically unified.

### Law 7 — Highlight-Safe XeGTAO via `builtinAOContext`
Never multiply raw beauty color by AO (`beauty.mul(gtao)` ruins metallic speculars and white porcelain). Feed half-res `XeGTAONode` + SVGF into `scenePass.contextNode = builtinAOContext(occlusion.getMaterialAONode())` so AO only darkens indirect ambient fill.

### Law 8 — Render Sky Inside Main Scene Pass (Eliminate A2C Foliage Halos)
When using Alpha-to-Coverage foliage or soft hair edges, draw the sky dome inside the main MSAA pass rather than compositing sky later — preventing bright/pink edge fringes against distant horizons.

### Law 9 — Per-Shot Pre-Baked Volumetric Sky Buffer
Never raymarch volumetric clouds every frame on real-time interactive canvases. Bake volumetric cloud scattering into a per-shot sky buffer (or PMREM) and pair with matching moving ground cloud-shadow projection for locked 60fps.

### Law 10 — Rigid-Body Precomputed Multi-Bounce Radiosity (`.bake`)
Eliminate the flat "plastic gray model" look on product turntables by baking 2-bounce diffuse radiosity and plinth contact occlusion once offline into a compact `.bake` cache rather than running live GPU raytracing on visitor page load.

---

## 3. Motion Blur, Camera & Lens Laws

### Law 11 — Depth-Aware Tile Motion Blur (Zero Sky/Background Bleeding)
Naive screen-space velocity blur smears moving foreground edges directly into static skies and distant monoliths. Use `MotionBlurNode` (32×32 tile-max Compute + depth-weighted gather on WebGPU, zero cost on static tiles) or offline `4×/8×` sub-frame temporal accumulation (`180°` shutter angle) during 4K export.

### Law 12 — Cut-Frame Instant Resolution Step-Down
If real-time dynamic resolution scaling is required on mid-tier GPUs, trigger resolution drops **exclusively on a hard shot-cut frame** (never mid-dolly) — human vision is blind to sharpness shifts across cuts but notices mid-shot shimmering immediately.

### Law 13 — Rack-Focus in Dioptres (`1 / distance`) + Subtle Focus Breathing
Interpolating focal distance linearly feels robotic near macro subjects. Lerp optical power in dioptres (`d = 1 / focusDist`) and pair with `1–2%` FOV focus breathing for genuine cinema prime lens feel.

### Law 14 — Foreground Anamorphic Bokeh Masks Near-Camera Low-Poly Assets
Keep hero silhouettes high-density, and push near-camera framing elements (foliage, lens dust, foreground railings) intentionally into shallow oval bokeh so polygonal edges melt into atmospheric depth.

### Law 15 — Fixed-Pattern / Blue-Noise Film Grain (Zero Banding, Zero Boil)
Add subtle luminance-weighted 35mm film grain (`0.018–0.026`) driven by stable screen coordinates / blue-noise hash to break 8-bit sky gradient banding without triggering noisy video-codec bitrate spikes.

---

## 4. Pipeline, Performance & Delivery Laws

### Law 16 — 8-Pass Selective Bloom (`BloomNode`) + MRT Emissive Isolation
Use 8-pass `BloomNode` (`~33%` lower memory bandwidth than 12-pass Bloom) fed exclusively by `mrt({ output, emissive })` so hero typography and bright studio walls never bleed fuzzy halos.

### Law 17 — `GPUTierDetector` 4-Tier Scaling + `compileAsync()` Poster-First Veil
Classify `desktop / mobile / weak / fallback` via adapter signals + `device.queue.onSubmittedWorkDone()` real wall-clock timing (never `stats-gl` timestamp sums), compile all pipelines via `await renderer.compileAsync(scene, camera)` behind a Poster-First veil, and enforce `<= 1.45 MP` / `DPR <= 2` in real-time interactive mode.

### Law 18 — Browser-Native WebCodecs 4K Offline Master (`4×/8×` Sub-Frames + Universal CFR H.264 MP4 + Foreground Guard)
For zero-CLI 4K export in the browser (`/tools/4k-cinema-recorder/`), combine deterministic `seek(t)` + `4×/8×` sub-frame motion blur accumulation + WebCodecs `VideoEncoder` defaulting to **Universal CFR H.264 MP4** (pure-JS `+faststart` MP4 muxer, with **WebM VP9** via vendored MIT `webm-muxer` as an optional fallback) + File System Access API streaming, and **always display a prominent foreground-tab warning** so users never minimize the tab and trigger Chrome's `20×` background timer throttle (`0.3s/frame → 6s/frame`).

---

## 5. Six Behind-the-Scenes Optical & Stability Disciplines (v3.3 · 2026-12 Production Upgrade)

Distilled from QuasiRay / Blender-Anything optical audits and real multi-view 60fps cinema breakdowns:

1. **Solid Refractive Lenses vs Zero-Thickness Flat Glass:** Treat optical crystals, watch sapphires, and glass vessels as closed refractive volumes (`thickness > 0`, physical IOR), whereas thin architectural windowpanes stay zero-thickness reflection/transmission sheets—never mix double-sided refraction artifacts onto flat architectural glazing.
2. **Pure-White `baseColor` + Beer-Lambert Volume Absorption:** On transmissive glass, water, and acrylic solids, keep `baseColor` near pure white (`#FFFFFF`) and drive chromatic tint strictly through physical attenuation color & distance (Beer-Lambert absorption) rather than muddying diffuse albedo.
3. **Albedo-to-Roughness Micro-Coupling:** Derive subtle roughness variation inversely from surface albedo/cavity maps so recessed seams, porous stone, and weathered grain read slightly matter while raised bevels catch crisper grazing highlights.
4. **Three-Band Light-Color Decoupling:** Keep sky/environment cool fill, directional sun/key warmth, and localized `2700K` practical interior lamps strictly decoupled across separate controls so dusk transitions never tint highlights or shadows into uniform mud.
5. **Regress-and-Revert Discipline:** Evaluate every optical tweak against the previous proof still; if contrast, material separation, or temporal stability worsens, revert immediately instead of stacking compensating hacks.
6. **Cliff-Free IBL Crossfade & `HalfFloatType` ACES Pass Sweeps:** Crossfade lazy-baked HDR PMREM environments smoothly across twilight/dusk transitions (zero 1-frame luma cliffs), composite multi-pass optical sweeps (`Clay → Depth → Normal → Beauty`) in `HalfFloatType` buffers preserving exact `ACESFilmic` + sRGB tone curves (`|Δluma| < 1.0`), keep ONE shadow-casting directional light with zero runtime `.castShadow` toggling, and verify anti-bleed pass isolation.
