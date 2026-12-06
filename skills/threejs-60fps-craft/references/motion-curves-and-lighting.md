# Studio Lighting (ACESFilmic + 85/15 Rule) & Tactile Motion Curves

Copy-ready Three.js lighting rigs, procedural offline environment maps, and physically accurate damping / spring integrators.

---

## 1. Renderer Color Pipeline (`ACESFilmicToneMapping`)

Always pair `SRGBColorSpace` output with `ACESFilmicToneMapping` so bright specular highlights smoothly roll off toward clean white instead of clipping into harsh saturated primaries:

```js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08; // Typical studio range: 0.95 – 1.18
```

Color textures (albedo / emissive maps) MUST declare `tex.colorSpace = THREE.SRGBColorSpace;`. Data maps (normal, roughness, metalness, displacement/depth) MUST remain linear (`THREE.NoColorSpace`).

---

## 2. The 85/15 Cool-Warm Studio Lighting Balance

Monochromatic lighting looks lifeless; 50/50 split neon lighting looks amateur. Allocate **~85% of total scene luminance to clean cool-neutral key & skylight** and **~15% to a tight warm rim/kicker** (or invert to 85% warm daylight + 15% cool sky fill for architectural sunlight scenes):

```js
export function createStudioLightingRig(scene, mode = "obsidian-cool") {
  const isWarmDay = mode === "porcelain-day";

  // 1. Hemisphere ambient lift (prevents crushed black shadow blobs)
  const hemi = new THREE.HemisphereLight(
    isWarmDay ? 0xfff8ee : 0xdbe8ff, // Sky / top bounce
    isWarmDay ? 0xb7c2d4 : 0x111521, // Ground bounce
    isWarmDay ? 0.85 : 0.45
  );
  scene.add(hemi);

  // 2. Primary Key Light (~65% of directional energy, elevated 35-45 deg off-axis)
  const key = new THREE.DirectionalLight(
    isWarmDay ? 0xfff2dc : 0xeaf2ff,
    isWarmDay ? 2.4 : 2.2
  );
  key.position.set(5.5, 8.0, 6.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  // 3. Soft Cool Fill (~20% energy, opposite side, no shadows)
  const fill = new THREE.DirectionalLight(
    isWarmDay ? 0xcadfff : 0x8fb8ff,
    isWarmDay ? 0.65 : 0.72
  );
  fill.position.set(-6.0, 3.0, 4.0);
  scene.add(fill);

  // 4. Tight Warm Rim / Kicker (~15% accent separating silhouette from backdrop)
  const rim = new THREE.DirectionalLight(
    isWarmDay ? 0x7aaeff : 0xffb36b,
    isWarmDay ? 0.55 : 0.95
  );
  rim.position.set(-3.5, 5.2, -6.5);
  scene.add(rim);

  return { hemi, key, fill, rim };
}
```

### Offline Procedural Studio Environment Map (`PMREMGenerator`, Zero External `.hdr`)

Metallic and clearcoat materials (`metalness > 0.4`, `roughness < 0.4`) appear dead black without an environment map. Generate a zero-network studio softbox cubemap in `< 8ms`:

```js
export function buildProceduralStudioEnv(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0e16);

  const panels = [
    { pos: [0, 8, 2], rot: [Math.PI / 2, 0, 0], size: [12, 8], color: 0xf0f6ff, intensity: 2.2 }, // Overhead softbox
    { pos: [9, 3, 4], rot: [0, -Math.PI / 2, 0], size: [8, 6], color: 0xd8e8ff, intensity: 1.4 }, // Cool side strip
    { pos: [-8, 2, -5], rot: [0, Math.PI / 3, 0], size: [7, 5], color: 0xffb778, intensity: 1.6 }, // Warm rim strip
  ];

  const disposables = [];
  for (const p of panels) {
    const geo = new THREE.PlaneGeometry(p.size[0], p.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...p.pos);
    m.rotation.set(...p.rot);
    envScene.add(m);
    disposables.push(geo, mat);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  disposables.forEach((d) => d.dispose());
  pmrem.dispose();
  return rt; // Assign scene.environment = rt.texture; dispose rt on cleanup()
}
```

---

## 3. Framerate-Independent Motion & Spring Physics

### 3.1 Exponential Damping (Camera Orbit, Cursor Parallax, Scroll Scrub)

Always clamp `dt = Math.min(0.05, Math.max(0, (now - lastNow) * 0.001))` before integrating:

```js
export function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
```

| Use Case | Recommended `lambda` | Feel |
|---|---|---|
| Cursor reticle / pointer shader uniform | `12 – 16` | Crisp, zero lag |
| Interactive 3D tilt / hover inspection | `7 – 10` | Weighted, luxury hardware feel |
| Scroll-driven 3D camera dolly | `4.5 – 6.5` | Cinematic glide without floaty overshoot |
| Ambient camera drift / theme blend | `2.5 – 4.0` | Slow, serene transition |

### 3.2 Semi-Implicit Euler Spring Integrator (UI Cards, Exploded Assemblies, Popovers)

```js
export function createSpring(initial = 0, stiffness = 260, damping = 28, mass = 1) {
  return { x: initial, v: 0, target: initial, stiffness, damping, mass };
}

export function stepSpring(s, dt) {
  const clampedDt = Math.min(dt, 0.033); // Prevent numerical blow-up after long pause
  const force = -s.stiffness * (s.x - s.target) - s.damping * s.v;
  s.v += (force / s.mass) * clampedDt;
  s.x += s.v * clampedDt;
  if (Math.abs(s.v) < 0.0005 && Math.abs(s.target - s.x) < 0.0005) {
    s.x = s.target;
    s.v = 0;
  }
  return s.x;
}
```

### Curated Spring Presets (Zero Bouncy Cartoon Overshoot)

| Preset | `stiffness` | `damping` | `mass` | Damping Ratio (`ζ`) | Ideal For |
|---|---|---|---|---|---|
| **Snappy Tactile** | `360` | `36` | `1.0` | `0.95` (near-critical) | Buttons, toggles, segmented switches |
| **Precision Hardware** | `240` | `30` | `1.0` | `0.97` (near-critical) | 3D exploded assemblies, modal drawers |
| **Silky Settling** | `170` | `26` | `1.0` | `1.00` (critically damped) | Camera focus transitions, hero reveals |
| **Subtle Pop** | `320` | `24` | `1.0` | `0.67` (controlled ~6% overshoot) | Callout pins, KPI milestone badges |

---

## 4. Matching CSS Easing Curves for HTML Overlays

Keep HTML overlays synchronized with your 3D canvas physics:

- **Decelerating arrival (hero / drawer):** `cubic-bezier(0.16, 1, 0.3, 1)` (`280ms–550ms`)
- **Micro hover / control feedback:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (`140ms–180ms`)
- **Symmetric state morph:** `cubic-bezier(0.4, 0, 0.2, 1)` (`220ms–300ms`)
