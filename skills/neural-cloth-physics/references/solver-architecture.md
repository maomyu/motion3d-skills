# Neural Cloth Physics — Dual-Solver Architecture & Drop-In Integration

Detailed solver internals and integration snippet migrated from `neural-cloth-physics/SKILL.md` for on-demand loading.

---

## 1. WebGPU Tier — NeDO (`~26 KB` FP16 WGSL Iterative Potential Architecture)

1. **Compact FP16 Weight Packing (`~26 KB`):** Pack `13,312` half-precision (`f16`) weights into `6,656 × u32` words (`26,624 bytes`) using IEEE-754 half-float packing (`unpack2x16float` in WGSL — works even without the `shader-f16` WebGPU feature).
2. **Parallel Vertex Potential Step (`@compute @workgroup_size(64)`):**
   - Integrates inertia, gravity, and deterministic curl wind field.
   - Evaluates a compact residual elastic potential gradient against the 4-ring neighborhood using the packed FP16 parameters.
   - Truncates penetration against analytical sphere colliders and the cursor interaction sphere (`r = cursorRadius`) in the same dispatch pass.
   - Writes updated positions directly into the render vertex `GPUBuffer` (**zero CPU readback**).

---

## 2. WebGL2 Tier — Zero-GC `24×24` Sub-Stepped XPBD Fallback

1. **Fixed `Float32Array` Layout:** Pre-allocate `positions`, `prevPositions`, `invMass`, `normals`, `uvs`, and constraint typed arrays once at init (zero per-frame GC).
2. **3 Tunable Constraint Families:**
   - **Structural** (`(i,j) ↔ (i+1,j) & (i,j+1)`): tensile stretch (`0.0001` silk vs `0.004` latex).
   - **Shear** (diagonals): resists skew wrinkling.
   - **Bending** (2-hop `(i,j) ↔ (i+2,j) & (i,j+2)`): produces broad sculptural drapery folds.
3. **Sub-Stepping (`substeps = 4`) + Collision Truncation:** Divide `dt = Math.min(dt, 1/30)` into `4` sub-steps, project free vertices (`invMass > 0`) outward from sphere obstacles (`dist < radius + margin`), and apply smooth cursor impulse truncation.
4. **In-Place Area-Weighted Smooth Normals:** Recompute `normals` in-place via `computeNormals()` and upload via `gl.bufferSubData` or Three.js `attr.needsUpdate = true`.

---

## 3. Drop-In Integration Pattern (Three.js or Raw WebGL2)

```js
import { createDualClothSolver } from "./cloth-dual-solver.js";

const cloth = await createDualClothSolver({
  device: renderer?.backend?.device || null, // null forces WebGL2 XPBD path
  cols: 24,
  rows: 24,
  width: 2.6,
  height: 2.2,
  pinMode: "top-corners", // "top-edge" | "top-corners" | "curtain-rings"
  sphereCollider: { x: 0, y: -0.15, z: -0.22, r: 0.52 },
});

function step(dt, elapsedSec, pointerWorld) {
  if (cloth.mode === "webgl2-xpbd") {
    cloth.step(dt, elapsedSec, pointerWorld);
    positionAttr.needsUpdate = true;
    normalAttr.needsUpdate = true;
  } else {
    const encoder = device.createCommandEncoder();
    cloth.dispatchGPU(encoder, dt, elapsedSec, pointerWorld);
    device.queue.submit([encoder.finish()]);
  }
}
```
