# Dither Tide — GLSL Fragment Shader & Motion Specification

Detailed WebGL2 fragment-shader math and integration snippet migrated from `dither-tide-shader/SKILL.md` for custom builds.

---

## 1. React / Next.js Drop-In Usage (`references/react/DitherTideCanvas.tsx`)

```tsx
import { DitherTideCanvas } from "./components/motion3d/DitherTideCanvas";

export function Hero() {
  return (
    <DitherTideCanvas className="min-h-screen flex items-center justify-center">
      <h1 className="text-5xl font-bold text-[#F2EEE5]">Your Product</h1>
    </DitherTideCanvas>
  );
}
```

---

## 2. GLSL Fragment Shader Math (Full-Screen Clip-Space Triangle)

Render a single full-screen clip-space triangle in WebGL2 (`antialias: false`, `depth: false`, `alpha: false`):

1. **DPR-Normalized Cell Grid:**
   - `uCellSize = max(2.0, floor((uResolution.x / 640.0) + 0.5))` (~640 logical dither cells across a 16:9 desktop viewport).
   - `vec2 cell = floor(gl_FragCoord.xy / uCellSize);`
   - `vec2 p = ((cell + 0.5) * uCellSize - 0.5 * uResolution) / min(uResolution.x, uResolution.y) * 2.1;`
2. **Seamless 10.0-Second Periodic Fluid Field:**
   - `float theta = 6.2831853 * fract(uTime / 10.0);`
   - `vec2 tVec = vec2(cos(theta), sin(theta)) * 0.65;` fed into the `zw` axes of a 4-octave **4D Simplex Noise FBM** (`lacunarity = 2.05`, `gain = 0.5`). Never use ping-pong `sin(t)` reversal.
3. **Two-Stage Domain Warping:**
   - Stage 1: `vec2 q = vec2(fbm4(p, tVec), fbm4(p + vec2(5.2, 1.3), tVec));`
   - Stage 2: `vec2 r = vec2(fbm4(p + 2.8 * q + vec2(1.7, 9.2), tVec), fbm4(p + 2.8 * q + vec2(8.3, 2.8), tVec));`
   - Density: `float f = fbm4(p + 3.2 * r, tVec);`
   - Remap via `smoothstep(-0.55, 0.72, f)` into `v` in `[0.0, 1.0]`, adding subtle pointer spring displacement when enabled.
4. **Indexed 1D Ramp + 4×4 Bayer Ordered Dithering:**
   - Matrix values `[0,8,2,10, 12,4,14,6, 3,11,1,9, 15,7,13,5]` indexed by `ivec2(mod(cell, 4.0))`.
   - Centered threshold: `float thresh = (bayerVal + 0.5) / 16.0;`
   - Quantize across stops: `float s = clamp(v, 0.0, 1.0) * 3.0; int i0 = int(floor(s)); int i1 = min(i0 + 1, 3);`
   - Output: `vec3 col = (fract(s) > thresh) ? palette(i1) : palette(i0);`
