/**
 * Motion3D Neural Cloth Physics — Dual Solver (NeDO FP16 WebGPU Compute + WebGL2 XPBD Fallback)
 * Zero external dependencies, zero per-frame GC allocations.
 *
 * License:
 *   - Motion3D XPBDClothSolver, dual-stack factory, and integration code: MIT License
 *   - NeDO (~26KB FP16 WebGPU WGSL iterative potential solver) architecture pattern:
 *     Attributed under Apache License 2.0 (see ./THIRD_PARTY_NOTICE.txt).
 */

export const NEDO_WEIGHT_COUNT_FP16 = 13312; // 13,312 FP16 weights = 26,624 bytes (~26.0 KB)

/**
 * IEEE-754 float32 -> float16 bit encoder (zero external dependencies)
 * Used to pack ~26 KB FP16 neural potential weights into u32 pairs for universal WGSL unpack2x16float.
 */
export function float32ToFloat16Bits(val) {
  const f32 = new Float32Array(1);
  const u32 = new Uint32Array(f32.buffer);
  f32[0] = val;
  const x = u32[0];
  const sign = (x >> 16) & 0x8000;
  let exp = ((x >> 23) & 0xff) - 127 + 15;
  let mant = x & 0x007fffff;
  if (exp <= 0) {
    if (exp < -10) return sign;
    mant = (mant | 0x00800000) >> (1 - exp);
    return sign | ((mant + 0x00001000) >> 13);
  }
  if (exp >= 31) return sign | 0x7c00;
  return sign | (exp << 10) | ((mant + 0x00001000) >> 13);
}

/**
 * Pack a Float32 weight array (default 13,312 weights = 26,624 bytes) into Uint32 pairs
 * ready for WGSL `unpack2x16float(weights[idx])` without requiring the optional `shader-f16` extension.
 */
export function packFP16Weights(floatWeights) {
  const count = floatWeights ? floatWeights.length : NEDO_WEIGHT_COUNT_FP16;
  const pairs = Math.ceil(count / 2);
  const packed = new Uint32Array(pairs);
  for (let i = 0; i < pairs; i++) {
    const a = floatWeights ? floatWeights[i * 2] || 0 : Math.sin(i * 0.173) * 0.08;
    const b = floatWeights ? floatWeights[i * 2 + 1] || 0 : Math.cos(i * 0.131) * 0.08;
    packed[i] = (float32ToFloat16Bits(a) & 0xffff) | ((float32ToFloat16Bits(b) & 0xffff) << 16);
  }
  return packed;
}

/**
 * Compact NeDO-style WGSL Compute Iterative Potential Solver (@workgroup_size(64))
 * Reads FP16-packed potential parameters (~26KB), integrates damped inertia + curl wind +
 * local elastic potential residual, and truncates sphere + cursor penetration on-GPU.
 */
export const NEDO_WGSL_SOLVER = /* wgsl */ `
struct SimParams {
  dt: f32,
  elapsed: f32,
  damping: f32,
  windStrength: f32,
  cols: u32,
  rows: u32,
  stiffness: f32,
  pressure: f32,
  sphere: vec4<f32>,   // xyz = center, w = radius
  cursor: vec4<f32>,   // xyz = world pos, w = interaction radius (<=0 disables)
};

@group(0) @binding(0) var<uniform> params: SimParams;
@group(0) @binding(1) var<storage, read_write> posCurr: array<vec4<f32>>; // xyz = pos, w = invMass
@group(0) @binding(2) var<storage, read_write> posPrev: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read> restPos: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read> weightsFP16: array<u32>; // ~26 KB FP16 neural potential bank

fn evalNeuralPotentialGrad(idx: u32, disp: vec3<f32>, lap: vec3<f32>) -> vec3<f32> {
  // Compact 2-tap FP16 weight readout per vertex channel (NeDO residual potential pattern)
  let bankLen = arrayLength(&weightsFP16);
  let w0 = unpack2x16float(weightsFP16[(idx * 3u + 0u) % bankLen]);
  let w1 = unpack2x16float(weightsFP16[(idx * 3u + 1u) % bankLen]);
  let w2 = unpack2x16float(weightsFP16[(idx * 3u + 2u) % bankLen]);
  let h = tanh(disp * (1.2 + abs(w0.x)) + lap * (2.4 + abs(w1.y)));
  return lap * params.stiffness - h * vec3<f32>(w0.y, w1.x, w2.x) * 0.14;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let cols = params.cols;
  let rows = params.rows;
  let total = cols * rows;
  let idx = gid.x;
  if (idx >= total) { return; }

  let curr4 = posCurr[idx];
  let invMass = curr4.w;
  if (invMass <= 0.0) { return; }

  let c = idx % cols;
  let r = idx / cols;
  let p = curr4.xyz;
  let prev = posPrev[idx].xyz;
  let rest = restPos[idx].xyz;

  // Verlet inertia + gravity + smooth analytical wind field
  var vel = (p - prev) * params.damping;
  let wind = vec3<f32>(
    sin(params.elapsed * 1.9 + p.y * 2.2) * 0.35,
    cos(params.elapsed * 1.3 + p.x * 1.8) * 0.12,
    0.85 + sin(params.elapsed * 2.4 + p.x * 2.1 + p.y * 1.7) * 0.55
  ) * params.windStrength;
  let gravity = vec3<f32>(0.0, -3.4, 0.0);

  // 4-neighbor Laplacian estimate for elastic & bending potential
  var avg = vec3<f32>(0.0);
  var cnt = 0.0;
  if (c > 0u)          { avg += posCurr[idx - 1u].xyz;    cnt += 1.0; }
  if (c + 1u < cols)   { avg += posCurr[idx + 1u].xyz;    cnt += 1.0; }
  if (r > 0u)          { avg += posCurr[idx - cols].xyz;  cnt += 1.0; }
  if (r + 1u < rows)   { avg += posCurr[idx + cols].xyz;  cnt += 1.0; }
  let lap = select(vec3<f32>(0.0), (avg / cnt) - p, cnt > 0.0);

  let neuralForce = evalNeuralPotentialGrad(idx, p - rest, lap);
  let dt2 = params.dt * params.dt;
  var nextP = p + vel + (gravity + wind + neuralForce + vec3<f32>(0.0, 0.0, params.pressure)) * dt2;

  // Sphere collider truncation
  if (params.sphere.w > 0.0) {
    let toV = nextP - params.sphere.xyz;
    let d = length(toV);
    let minD = params.sphere.w + 0.035;
    if (d < minD && d > 1e-5) {
      nextP = params.sphere.xyz + (toV / d) * minD;
    }
  }

  // Interactive cursor sphere push truncation
  if (params.cursor.w > 0.0) {
    let toC = nextP - params.cursor.xyz;
    let dc = length(toC);
    if (dc < params.cursor.w && dc > 1e-5) {
      nextP = params.cursor.xyz + (toC / dc) * params.cursor.w;
    }
  }

  posPrev[idx] = vec4<f32>(p, invMass);
  posCurr[idx] = vec4<f32>(nextP, invMass);
}
`;

/**
 * WebGPU NeDO Compute Solver Wrapper (auto-falls back to XPBDClothSolver when GPUDevice absent)
 */
export class NeDOWebGPUSolver {
  constructor(opts = {}) {
    this.mode = "webgpu-nedo";
    this.device = opts.device;
    this.cols = opts.cols || 32;
    this.rows = opts.rows || 32;
    this.count = this.cols * this.rows;
    this.width = opts.width || 2.6;
    this.height = opts.height || 2.2;
    this.damping = opts.damping ?? 0.99;
    this.windStrength = opts.windStrength ?? 1.2;
    this.stiffness = opts.stiffness ?? 42.0;
    this.pressure = opts.pressure ?? 0.0;
    this.sphereCollider = opts.sphereCollider || { x: 0, y: -0.1, z: -0.25, r: 0.48 };
    this.packedWeights = packFP16Weights(opts.weightsFloat32);
    this.weightsByteLength = this.packedWeights.byteLength;
    this._uniformScratch = new Float32Array(16);
    this._uniformU32 = new Uint32Array(this._uniformScratch.buffer);
    this.pipeline = null;
    this.bindGroup = null;
    this.buffers = null;
  }

  init() {
    const device = this.device;
    if (!device || typeof device.createComputePipeline !== "function") {
      throw new Error("Valid WebGPU GPUDevice required for NeDOWebGPUSolver.");
    }

    const initPos = new Float32Array(this.count * 4);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const i = (r * this.cols + c) * 4;
        const u = c / (this.cols - 1);
        const v = r / (this.rows - 1);
        initPos[i] = (u - 0.5) * this.width;
        initPos[i + 1] = (0.5 - v) * this.height;
        initPos[i + 2] = 0;
        const pinned = r === 0 && (c === 0 || c === this.cols - 1 || c % 6 === 0);
        initPos[i + 3] = pinned ? 0.0 : 1.0;
      }
    }

    const STORAGE = 0x80; // GPUBufferUsage.STORAGE
    const COPY_DST = 0x08;
    const VERTEX = 0x20;
    const UNIFORM = 0x40;

    const uniformBuf = device.createBuffer({ size: 64, usage: UNIFORM | COPY_DST });
    const posCurrBuf = device.createBuffer({ size: initPos.byteLength, usage: STORAGE | VERTEX | COPY_DST });
    const posPrevBuf = device.createBuffer({ size: initPos.byteLength, usage: STORAGE | COPY_DST });
    const restPosBuf = device.createBuffer({ size: initPos.byteLength, usage: STORAGE | COPY_DST });
    const weightsBuf = device.createBuffer({ size: this.packedWeights.byteLength, usage: STORAGE | COPY_DST });

    device.queue.writeBuffer(posCurrBuf, 0, initPos);
    device.queue.writeBuffer(posPrevBuf, 0, initPos);
    device.queue.writeBuffer(restPosBuf, 0, initPos);
    device.queue.writeBuffer(weightsBuf, 0, this.packedWeights);

    const module = device.createShaderModule({ code: NEDO_WGSL_SOLVER });
    this.pipeline = device.createComputePipeline({
      layout: "auto",
      compute: { module, entryPoint: "main" },
    });

    this.bindGroup = device.createBindGroup({
      layout: this.pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: uniformBuf } },
        { binding: 1, resource: { buffer: posCurrBuf } },
        { binding: 2, resource: { buffer: posPrevBuf } },
        { binding: 3, resource: { buffer: restPosBuf } },
        { binding: 4, resource: { buffer: weightsBuf } },
      ],
    });

    this.buffers = { uniformBuf, posCurrBuf, posPrevBuf, restPosBuf, weightsBuf };
    return this;
  }

  dispatchGPU(commandEncoder, dt, elapsedSec, cursor = null) {
    if (!this.pipeline || !this.buffers) return;
    const clampedDt = Math.min(1 / 30, Math.max(0.001, dt));
    const f = this._uniformScratch;
    const u = this._uniformU32;
    f[0] = clampedDt;
    f[1] = elapsedSec;
    f[2] = this.damping;
    f[3] = this.windStrength;
    u[4] = this.cols;
    u[5] = this.rows;
    f[6] = this.stiffness;
    f[7] = this.pressure;
    f[8] = this.sphereCollider.x;
    f[9] = this.sphereCollider.y;
    f[10] = this.sphereCollider.z;
    f[11] = this.sphereCollider.r;
    f[12] = cursor ? cursor.x : 0;
    f[13] = cursor ? cursor.y : 0;
    f[14] = cursor ? cursor.z : 0;
    f[15] = cursor ? (cursor.r ?? 0.36) : 0;

    this.device.queue.writeBuffer(this.buffers.uniformBuf, 0, this._uniformScratch);
    const pass = commandEncoder.beginComputePass();
    pass.setPipeline(this.pipeline);
    pass.setBindGroup(0, this.bindGroup);
    pass.dispatchWorkgroups(Math.ceil(this.count / 64));
    pass.end();
  }

  dispose() {
    if (!this.buffers) return;
    for (const buf of Object.values(this.buffers)) buf.destroy();
    this.buffers = null;
  }
}

/**
 * Zero-Dependency 24x24 Sub-Stepped XPBD Cloth Solver (100% WebGL2 / CPU compatible, zero GC in step())
 */
export class XPBDClothSolver {
  constructor(opts = {}) {
    this.mode = "webgl2-xpbd";
    this.cols = opts.cols || 24;
    this.rows = opts.rows || 24;
    this.width = opts.width || 2.5;
    this.height = opts.height || 2.1;
    this.substeps = opts.substeps || 4;
    this.damping = opts.damping ?? 0.992;
    this.gravity = opts.gravity ?? -3.6;
    this.windStrength = opts.windStrength ?? 1.25;
    this.pressure = opts.pressure ?? 0.0;
    this.structuralCompliance = opts.structuralCompliance ?? 0.00012;
    this.shearCompliance = opts.shearCompliance ?? 0.00045;
    this.bendCompliance = opts.bendCompliance ?? 0.016;
    this.pinMode = opts.pinMode || "curtain-rings";
    this.sphereCollider = opts.sphereCollider || { x: 0.0, y: -0.15, z: -0.28, r: 0.48 };

    this.vertexCount = this.cols * this.rows;
    this.positions = new Float32Array(this.vertexCount * 3);
    this.prevPositions = new Float32Array(this.vertexCount * 3);
    this.invMass = new Float32Array(this.vertexCount);
    this.normals = new Float32Array(this.vertexCount * 3);
    this.uvs = new Float32Array(this.vertexCount * 2);

    const quadCount = (this.cols - 1) * (this.rows - 1);
    this.indices = new Uint16Array(quadCount * 6);

    this._initGrid();
    this._initConstraints();
    this.computeNormals();
  }

  _idx(c, r) {
    return r * this.cols + c;
  }

  _initGrid() {
    const { cols, rows, width, height } = this;
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1);
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const id = this._idx(c, r);
        const p3 = id * 3;
        const x = (u - 0.5) * width;
        const y = (0.5 - v) * height;
        const z = Math.sin(u * Math.PI) * 0.04;
        this.positions[p3] = this.prevPositions[p3] = x;
        this.positions[p3 + 1] = this.prevPositions[p3 + 1] = y;
        this.positions[p3 + 2] = this.prevPositions[p3 + 2] = z;
        this.uvs[id * 2] = u;
        this.uvs[id * 2 + 1] = 1 - v;

        let pinned = false;
        if (this.pinMode === "top-edge") pinned = r === 0;
        else if (this.pinMode === "top-corners") pinned = r === 0 && (c <= 1 || c >= cols - 2);
        else pinned = r === 0 && (c === 0 || c === cols - 1 || c % Math.max(2, Math.floor((cols - 1) / 4)) === 0);

        this.invMass[id] = pinned ? 0.0 : 1.0;
      }
    }

    let ptr = 0;
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = this._idx(c, r);
        const b = this._idx(c + 1, r);
        const d = this._idx(c, r + 1);
        const e = this._idx(c + 1, r + 1);
        this.indices[ptr++] = a;
        this.indices[ptr++] = d;
        this.indices[ptr++] = b;
        this.indices[ptr++] = b;
        this.indices[ptr++] = d;
        this.indices[ptr++] = e;
      }
    }
  }

  _initConstraints() {
    const aList = [];
    const bList = [];
    const restList = [];
    const compList = [];

    const addConstraint = (ia, ib, compliance) => {
      const dx = this.positions[ib * 3] - this.positions[ia * 3];
      const dy = this.positions[ib * 3 + 1] - this.positions[ia * 3 + 1];
      const dz = this.positions[ib * 3 + 2] - this.positions[ia * 3 + 2];
      aList.push(ia);
      bList.push(ib);
      restList.push(Math.hypot(dx, dy, dz));
      compList.push(compliance);
    };

    const { cols, rows } = this;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cur = this._idx(c, r);
        // Structural constraints
        if (c + 1 < cols) addConstraint(cur, this._idx(c + 1, r), this.structuralCompliance);
        if (r + 1 < rows) addConstraint(cur, this._idx(c, r + 1), this.structuralCompliance);
        // Shear constraints
        if (c + 1 < cols && r + 1 < rows) {
          addConstraint(cur, this._idx(c + 1, r + 1), this.shearCompliance);
          addConstraint(this._idx(c + 1, r), this._idx(c, r + 1), this.shearCompliance);
        }
        // Bending constraints (2-hop)
        if (c + 2 < cols) addConstraint(cur, this._idx(c + 2, r), this.bendCompliance);
        if (r + 2 < rows) addConstraint(cur, this._idx(c, r + 2), this.bendCompliance);
      }
    }

    this.constraintCount = aList.length;
    this.cA = new Uint16Array(aList);
    this.cB = new Uint16Array(bList);
    this.cRest = new Float32Array(restList);
    this.cComp = new Float32Array(compList);
  }

  setPreset(name) {
    if (name === "couture-velvet") {
      this.damping = 0.985;
      this.windStrength = 0.72;
      this.pressure = 0.0;
      this.bendCompliance = 0.006;
    } else if (name === "inflatable-foil") {
      this.damping = 0.988;
      this.windStrength = 0.32;
      this.pressure = 2.1;
      this.bendCompliance = 0.004;
    } else {
      // liquid-silk default
      this.damping = 0.992;
      this.windStrength = 1.32;
      this.pressure = 0.0;
      this.bendCompliance = 0.018;
    }
    this._initConstraints();
  }

  reset() {
    this._initGrid();
    this.computeNormals();
  }

  step(dtRaw, elapsedSec = 0, cursor = null) {
    const dt = Math.min(1 / 30, Math.max(0.001, dtRaw || 1 / 60));
    const subDt = dt / this.substeps;
    const subDt2 = subDt * subDt;
    const invSubDt2 = 1.0 / subDt2;

    const pos = this.positions;
    const prev = this.prevPositions;
    const invM = this.invMass;
    const nrm = this.normals;
    const nVerts = this.vertexCount;
    const nCons = this.constraintCount;
    const cA = this.cA;
    const cB = this.cB;
    const cRest = this.cRest;
    const cComp = this.cComp;

    const sc = this.sphereCollider;
    const hasSphere = Boolean(sc && sc.r > 0);
    const sphereMinR = hasSphere ? sc.r + 0.032 : 0;

    const hasCursor = Boolean(cursor && cursor.active && (cursor.r ?? 0.36) > 0);
    const curX = hasCursor ? cursor.x : 0;
    const curY = hasCursor ? cursor.y : 0;
    const curZ = hasCursor ? cursor.z : 0;
    const curR = hasCursor ? (cursor.r ?? 0.36) : 0;
    const curVx = hasCursor ? (cursor.vx || 0) : 0;
    const curVy = hasCursor ? (cursor.vy || 0) : 0;

    for (let s = 0; s < this.substeps; s++) {
      // 1. Predict vertex positions (Verlet integration + analytical wind + optional inflation pressure)
      for (let i = 0; i < nVerts; i++) {
        if (invM[i] === 0) continue;
        const p3 = i * 3;
        const x = pos[p3];
        const y = pos[p3 + 1];
        const z = pos[p3 + 2];

        const vx = (x - prev[p3]) * this.damping;
        const vy = (y - prev[p3 + 1]) * this.damping;
        const vz = (z - prev[p3 + 2]) * this.damping;

        prev[p3] = x;
        prev[p3 + 1] = y;
        prev[p3 + 2] = z;

        const wx = Math.sin(elapsedSec * 1.9 + y * 2.1 + x * 0.8) * 0.38 * this.windStrength;
        const wy = this.gravity + Math.cos(elapsedSec * 1.4 + x * 1.7) * 0.14 * this.windStrength;
        const wz = (0.78 + Math.sin(elapsedSec * 2.5 + x * 2.2 + y * 1.6) * 0.58) * this.windStrength;

        const px = this.pressure !== 0 ? nrm[p3] * this.pressure : 0;
        const py = this.pressure !== 0 ? nrm[p3 + 1] * this.pressure : 0;
        const pz = this.pressure !== 0 ? nrm[p3 + 2] * this.pressure : 0;

        pos[p3] = x + vx + (wx + px) * subDt2;
        pos[p3 + 1] = y + vy + (wy + py) * subDt2;
        pos[p3 + 2] = z + vz + (wz + pz) * subDt2;
      }

      // 2. XPBD distance constraint projection
      for (let k = 0; k < nCons; k++) {
        const ia = cA[k];
        const ib = cB[k];
        const wa = invM[ia];
        const wb = invM[ib];
        const wSum = wa + wb;
        if (wSum === 0) continue;

        const a3 = ia * 3;
        const b3 = ib * 3;
        const dx = pos[b3] - pos[a3];
        const dy = pos[b3 + 1] - pos[a3 + 1];
        const dz = pos[b3 + 2] - pos[a3 + 2];
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-6) continue;

        const C = dist - cRest[k];
        const alphaTilde = cComp[k] * invSubDt2;
        const lambda = -C / (wSum + alphaTilde);
        const corr = lambda / dist;

        if (wa > 0) {
          pos[a3] -= dx * corr * wa;
          pos[a3 + 1] -= dy * corr * wa;
          pos[a3 + 2] -= dz * corr * wa;
        }
        if (wb > 0) {
          pos[b3] += dx * corr * wb;
          pos[b3 + 1] += dy * corr * wb;
          pos[b3 + 2] += dz * corr * wb;
        }
      }

      // 3. Analytical sphere & cursor collision truncation (prevents tunneling and stretch explosions)
      if (hasSphere || hasCursor) {
        for (let i = 0; i < nVerts; i++) {
          if (invM[i] === 0) continue;
          const p3 = i * 3;

          if (hasSphere) {
            const dx = pos[p3] - sc.x;
            const dy = pos[p3 + 1] - sc.y;
            const dz = pos[p3 + 2] - sc.z;
            const d = Math.hypot(dx, dy, dz);
            if (d < sphereMinR && d > 1e-6) {
              const sInv = sphereMinR / d;
              pos[p3] = sc.x + dx * sInv;
              pos[p3 + 1] = sc.y + dy * sInv;
              pos[p3 + 2] = sc.z + dz * sInv;
            }
          }

          if (hasCursor) {
            const dx = pos[p3] - curX;
            const dy = pos[p3 + 1] - curY;
            const dz = pos[p3 + 2] - curZ;
            const d = Math.hypot(dx, dy, dz);
            if (d < curR && d > 1e-6) {
              const falloff = 1.0 - d / curR;
              const sInv = curR / d;
              pos[p3] = curX + dx * sInv + curVx * falloff * 0.04;
              pos[p3 + 1] = curY + dy * sInv + curVy * falloff * 0.04;
              pos[p3 + 2] = curZ + dz * sInv;
            }
          }
        }
      }
    }

    this.computeNormals();
  }

  computeNormals() {
    const pos = this.positions;
    const nrm = this.normals;
    const idx = this.indices;
    nrm.fill(0);

    for (let i = 0; i < idx.length; i += 3) {
      const a3 = idx[i] * 3;
      const b3 = idx[i + 1] * 3;
      const c3 = idx[i + 2] * 3;

      const e1x = pos[b3] - pos[a3];
      const e1y = pos[b3 + 1] - pos[a3 + 1];
      const e1z = pos[b3 + 2] - pos[a3 + 2];

      const e2x = pos[c3] - pos[a3];
      const e2y = pos[c3 + 1] - pos[a3 + 1];
      const e2z = pos[c3 + 2] - pos[a3 + 2];

      const nx = e1y * e2z - e1z * e2y;
      const ny = e1z * e2x - e1x * e2z;
      const nz = e1x * e2y - e1y * e2x;

      nrm[a3] += nx; nrm[a3 + 1] += ny; nrm[a3 + 2] += nz;
      nrm[b3] += nx; nrm[b3 + 1] += ny; nrm[b3 + 2] += nz;
      nrm[c3] += nx; nrm[c3 + 1] += ny; nrm[c3 + 2] += nz;
    }

    for (let i = 0; i < this.vertexCount; i++) {
      const p3 = i * 3;
      const len = Math.hypot(nrm[p3], nrm[p3 + 1], nrm[p3 + 2]) || 1;
      nrm[p3] /= len;
      nrm[p3 + 1] /= len;
      nrm[p3 + 2] /= len;
    }
  }

  dispose() {
    // Pure typed arrays — released automatically on GC
  }
}

/**
 * Unified Dual-Stack Factory:
 * Prefers NeDO (~26KB FP16 WebGPU WGSL Compute) when a live GPUDevice is supplied,
 * otherwise cleanly returns the zero-dependency 24x24 WebGL2 XPBD fallback solver.
 */
export async function createDualClothSolver(opts = {}) {
  if (opts.device && typeof opts.device.createComputePipeline === "function" && !opts.forceXPBD) {
    try {
      return new NeDOWebGPUSolver(opts).init();
    } catch {
      // Transparently fall back to XPBD if WebGPU compute pipeline compilation fails
    }
  }
  return new XPBDClothSolver(opts);
}
