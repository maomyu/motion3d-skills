# Lighting Recipes & Depth Map Tuning Guide (`image-to-3d-hero`)

Drop any of the 4 uniform sets below into `HERO_CONFIG.lighting` inside [`depth-parallax-hero-template.html`](depth-parallax-hero-template.html) to match your brand polarity.

---

## 1. Curated Studio Lighting Presets

| Preset ID | Best For | Key Specular (`uLightColor`) | Rim Accent (`uRimColor`) | Ambient Lift (`uAmbient`) | Specular Strength (`uSpecPower`) | Shininess (`uShininess`) | Depth Strength (`uDepthStrength`) |
|---|---|---|---|---|---|---|---|
| `obsidian-rim` | Dark hardware, AI compute, metallic logos | `#EAF2FF` (`0.918, 0.949, 1.000`) | `#FFB36B` (`1.000, 0.702, 0.420`) | `0.86` | `0.42` | `38.0` | `0.032` |
| `porcelain-day` | Light editorial products, ceramics, architecture | `#FFF8EE` (`1.000, 0.973, 0.933`) | `#8AB8FF` (`0.541, 0.722, 1.000`) | `0.94` | `0.26` | `26.0` | `0.024` |
| `amber-foundry` | Industrial audio gear, watches, warm photography | `#FFE6C2` (`1.000, 0.902, 0.761`) | `#FF7A3D` (`1.000, 0.478, 0.239`) | `0.84` | `0.48` | `44.0` | `0.035` |
| `cobalt-studio` | High-contrast monochrome/electric tech heroes | `#F4F7FF` (`0.957, 0.969, 1.000`) | `#3B82F6` (`0.231, 0.510, 0.965`) | `0.88` | `0.46` | `48.0` | `0.030` |

---

## 2. Subject-Specific Parameter Guidelines

### A. Precision Hardware / Product Photography (e.g., Lenses, Headphones, Devices)
- `depthStrength`: `0.028 – 0.038`
- `tiltDeg`: `4.5°`
- `normalScale`: `2.2`
- `specStrength`: `0.42`
- **Tip:** Keep the background depth uniform (`0.05 – 0.15`) and give the hero product body `0.55 – 0.95` with a `6px` blur on the silhouette boundary.

### B. Flat Brand Logos & Geometric Marks
- `depthStrength`: `0.020 – 0.028`
- `tiltDeg`: `5.5°`
- `normalScale`: `3.0` (stronger beveled edge highlight along logo contours!)
- `specStrength`: `0.55`
- **Tip:** Build the depth map by taking the alpha mask of the logo, filling it white on black, and applying a `10px` inner bevel blur so the logo edges catch realistic brushed-metal specular glints as the pointer sweeps across.

### C. Editorial Illustrations & Architectural Renders
- `depthStrength`: `0.022 – 0.032`
- `tiltDeg`: `3.0°`
- `normalScale`: `1.4` (subtle relief so painterly brush textures stay authentic)
- `specStrength`: `0.22`
- **Tip:** Separate into 3–4 clean depth planes (sky `0.05`, midground buildings `0.40`, hero subject `0.80`, foreground framing elements `0.95`).

---

## 3. Troubleshooting Common 2.5D Artifacts

| Symptom | Root Cause | Exact Fix |
|---|---|---|
| Rubber-band stretching around subject edges | Depth map has razor-hard 1px binary edge jump (`0.0 -> 1.0`) or `depthStrength > 0.05` | Blur depth map `5px–8px` Gaussian AND lower `depthStrength` to `<= 0.036` |
| Blocky square glints in specular highlight | JPEG/lossy compression blocks inside depth map corrupt Sobel derivatives | Export depth map as lossless PNG or `cwebp -lossless` |
| Subject shifts *opposite* to expected perspective | Inverted depth map (dark = near, white = far) | Invert depth map (`1.0 - d`) or negate `depthStrength` |
| Black border edges exposed during large tilt | Displaced UVs sample outside `[0, 1]` | Shader zooms UV cleanly by `1.0 - abs(uDepthStrength) * 1.4` and clamps `CLAMP_TO_EDGE` |

---

## 4. Shader & CSS 3D Tilt Math Reference

Core equations implemented across [`depth-parallax-hero-template.html`](depth-parallax-hero-template.html):

1. **Sobel Tangent-Space Normal Reconstruction (`uNormalScale` = `s`):**
   ```glsl
   vec3 N = normalize(vec3(dx * s, dy * s, 1.0));
   ```
2. **Cursor-Tracked Virtual Key Lamp Position:**
   ```glsl
   vec3 lightPos = vec3(uMouse.x * 0.9, uMouse.y * 0.9, 0.72);
   ```
3. **Blinn-Phong Half-Vector Specular Term:**
   ```glsl
   float spec = pow(max(dot(N, H), 0.0), uShininess);
   ```
4. **GPU-Composited CSS 3D Stage Tilt (clamped `<= 6°`, damped via `1 - Math.exp(-8 * dt)`):**
   ```css
   transform: perspective(1200px) rotateX(...) rotateY(...);
   ```
