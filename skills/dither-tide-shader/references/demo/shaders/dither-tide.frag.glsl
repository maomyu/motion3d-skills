#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uCellSize;
uniform vec2 uPointer;         // Isotropic UV space pointer position
uniform vec2 uPointerVel;      // Smoothed pointer velocity vector
uniform float uPointerEnergy;  // 0.0 when idle, smoothly decays after interaction
uniform vec2 uRippleOrigin;    // Last click/tap position in isotropic UV
uniform float uRippleAge;      // Seconds since last click/tap
uniform float uRippleAmp;      // 0.0 when idle

out vec4 fragColor;

const float LOOP_DURATION = 10.0;
const float TWO_PI = 6.283185307179586;

// ---------------------------------------------------------------------------
// 4D Simplex Noise (Ashima Arts / Ian McEwan / Stefan Gustavson)
// Smooth C2 isotropic 4D noise enabling seamless 2π periodic loop trajectories
// ---------------------------------------------------------------------------
vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

float mod289(float x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 10.0) * x);
}

float permute(float x) {
  return mod289(((x * 34.0) + 10.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float taylorInvSqrt(float r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec4 grad4(float j, vec4 ip) {
  const vec4 ones = vec4(1.0, 1.0, 1.0, -1.0);
  vec4 p, s;
  p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
  p.w = 1.5 - dot(abs(p.xyz), ones.xyz);
  s = vec4(lessThan(p, vec4(0.0)));
  p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;
  return p;
}

const float F4 = 0.309016994374947451;

float snoise(vec4 v) {
  const vec4 C = vec4(
    0.138196601125011,
    0.276393202250021,
    0.414589803375032,
   -0.447213595499958
  );

  vec4 i  = floor(v + dot(v, vec4(F4)));
  vec4 x0 = v - i + dot(i, C.xxxx);

  vec4 i0;
  vec3 isX = step(x0.yzw, x0.xxx);
  vec3 isYZ = step(x0.zww, x0.yyz);
  i0.x = isX.x + isX.y + isX.z;
  i0.yzw = 1.0 - isX;
  i0.y += isYZ.x + isYZ.y;
  i0.zw += 1.0 - isYZ.xy;
  i0.z += isYZ.z;
  i0.w += 1.0 - isYZ.z;

  vec4 i3 = clamp(i0, 0.0, 1.0);
  vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
  vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);

  vec4 x1 = x0 - i1 + C.xxxx;
  vec4 x2 = x0 - i2 + C.yyyy;
  vec4 x3 = x0 - i3 + C.zzzz;
  vec4 x4 = x0 + C.wwww;

  i = mod289(i);
  float j0 = permute(permute(permute(permute(i.w) + i.z) + i.y) + i.x);
  vec4 j1 = permute(
    permute(
      permute(
        permute(i.w + vec4(i1.w, i2.w, i3.w, 1.0))
        + i.z + vec4(i1.z, i2.z, i3.z, 1.0)
      )
      + i.y + vec4(i1.y, i2.y, i3.y, 1.0)
    )
    + i.x + vec4(i1.x, i2.x, i3.x, 1.0)
  );

  vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);

  vec4 p0 = grad4(j0, ip);
  vec4 p1 = grad4(j1.x, ip);
  vec4 p2 = grad4(j1.y, ip);
  vec4 p3 = grad4(j1.z, ip);
  vec4 p4 = grad4(j1.w, ip);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  p4 *= taylorInvSqrt(dot(p4, p4));

  vec3 m0 = max(0.6 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec2 m1 = max(0.6 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);
  m0 = m0 * m0;
  m1 = m1 * m1;
  return 49.0 * (
    dot(m0 * m0, vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2))) +
    dot(m1 * m1, vec2(dot(p3, x3), dot(p4, x4)))
  );
}

// ---------------------------------------------------------------------------
// Organic Periodic 4D FBM (3-octave warp + 4-octave density, octave-rotated)
// Balances monumental sweeping continents with feathery turbulent vortices
// ---------------------------------------------------------------------------
const mat2 OCT_ROT = mat2(0.80, 0.60, -0.60, 0.80);

float fbmWarp(vec2 p, vec2 t) {
  float value = 0.0;
  float amp = 0.44;
  vec2 q = p;
  vec2 tt = t;
  for (int i = 0; i < 3; i++) {
    value += amp * snoise(vec4(q, tt));
    q = OCT_ROT * q * 2.00 + vec2(1.73, 3.11);
    tt = OCT_ROT * tt * 1.24;
    amp *= 0.44;
  }
  return value;
}

float fbmDensity(vec2 p, vec2 t) {
  float value = 0.0;
  float amp = 0.56;
  vec2 q = p;
  vec2 tt = t;
  for (int i = 0; i < 4; i++) {
    value += amp * snoise(vec4(q, tt));
    q = OCT_ROT * q * 2.02 + vec2(2.41, 1.67);
    tt = OCT_ROT * tt * 1.26;
    amp *= 0.43;
  }
  return value;
}

// ---------------------------------------------------------------------------
// Screen-Locked 4x4 Bayer Ordered Dithering Matrix (half-step centered)
// ---------------------------------------------------------------------------
float bayerThreshold(ivec2 cell) {
  int x = cell.x & 3;
  int y = cell.y & 3;
  const float BAYER[16] = float[16](
     0.0,  8.0,  2.0, 10.0,
    12.0,  4.0, 14.0,  6.0,
     3.0, 11.0,  1.0,  9.0,
    15.0,  7.0, 13.0,  5.0
  );
  return (BAYER[y * 4 + x] + 0.5) / 16.0;
}

// ---------------------------------------------------------------------------
// Exact 4-Stop Thermal-Risograph Palette (strict sRGB, zero tone mapping)
// ---------------------------------------------------------------------------
vec3 paletteColor(int idx) {
  if (idx <= 0) return vec3(0.04705882, 0.04705882, 0.05098039); // #0C0C0D Obsidian Void
  if (idx == 1) return vec3(0.23921569, 0.16470588, 0.99607843); // #3D2AFE Electric Ultramarine
  if (idx == 2) return vec3(0.99215686, 0.34901961, 0.12549020); // #FD5920 Blaze Vermilion
  return vec3(0.94901961, 0.93333333, 0.89803922);               // #F2EEE5 Warm Bone
}

void main() {
  // 1. Screen-space cell quantization (razor-sharp stationary square grid)
  vec2 cell = floor(gl_FragCoord.xy / uCellSize);
  vec2 cellCenter = (cell + 0.5) * uCellSize;

  // 2. Isotropic aspect-normalized coordinates (prevents swirl stretching)
  float minDim = min(uResolution.x, uResolution.y);
  vec2 uv = (cellCenter - 0.5 * uResolution) / minDim;

  // 3. Optional subtle interactive pointer advection & thermal click ripple
  //    (strictly 0.0 during autonomous idle playback)
  vec2 pUv = uv;
  float rippleBoost = 0.0;
  if (uPointerEnergy > 0.0005) {
    vec2 d = pUv - uPointer;
    float dist2 = dot(d, d);
    float falloff = exp(-dist2 * 7.5) * uPointerEnergy;
    vec2 swirl = vec2(-d.y, d.x) * (1.15 * falloff);
    pUv -= uPointerVel * (0.45 * falloff) + swirl * 0.28;
  }
  if (uRippleAmp > 0.0005) {
    vec2 rd = pUv - uRippleOrigin;
    float rDist = length(rd);
    float waveFront = uRippleAge * 0.58;
    float ring = exp(-pow((rDist - waveFront) * 6.0, 2.0));
    float wave = sin((rDist - waveFront) * 16.0) * ring * uRippleAmp;
    pUv += normalize(rd + vec2(1e-5)) * wave * 0.06;
    rippleBoost = ring * uRippleAmp * 0.24;
  }

  // Isotropic orientation & monumental billowing fluid scale
  const mat2 VIEW_FRAME = mat2(-0.971186, -0.238323, -0.238323, 0.971186);
  vec2 p = VIEW_FRAME * pUv * 0.778;

  // 4. Seamless 10.0-second periodic 4D circular time trajectory (zero seam)
  float phase = fract(uTime / LOOP_DURATION);
  float theta = TWO_PI * phase + 3.972;
  vec2 tLoop1 = vec2(cos(theta), sin(theta)) * 1.074;
  vec2 tLoop2 = vec2(cos(theta + 1.15), sin(theta + 1.15)) * 1.00956;

  // 5. Two-stage Inigo Quilez domain warping (zero global DC offset)
  const vec2 SEED_Q = vec2(-19.680, 3.793);
  const vec2 SEED_R = vec2(6.596, 12.758);

  vec2 q = vec2(
    fbmWarp(p + SEED_Q, tLoop1),
    fbmWarp(p + SEED_Q + vec2(5.2, 1.3), tLoop1 + vec2(3.7, -2.1))
  );

  vec2 r = vec2(
    fbmWarp(p + 1.467 * q + SEED_R, tLoop2 + vec2(-1.4, 2.9)),
    fbmWarp(p + 1.467 * q + SEED_R + vec2(6.6, -6.4), tLoop2 + vec2(4.2, 1.3))
  );

  // Final 4-octave marbled scalar density field
  float f = fbmDensity(p + 1.729 * r + SEED_Q * 0.5 + vec2(-2.1, 3.4), tLoop1 * 1.04 + vec2(-2.6, 5.1));

  // Subtle warp-coupled depth with zero destructive DC seesaw
  float raw = f + 0.14 * (r.x - 0.60 * q.y) + 0.004 + rippleBoost;

  // Expanded scalar contrast window (span 0.81 + 11.5% centered S-curve) preserves
  // velvety halftone violet/apricot bands while cleanly reaching solid Black & Bone extremes
  float v = clamp((raw + 0.405) / 0.810, 0.0, 1.0);
  v = clamp(mix(v, smoothstep(0.0, 1.0, v), 0.115), 0.0, 1.0);

  // 6. Indexed 1D ramp mapping + 4x4 Bayer ordered dithering
  //    Transitions occur STRICTLY between adjacent palette stops (K<->B, B<->O, O<->W)
  float scaled = v * 3.0;
  int i0 = int(floor(scaled));
  int i1 = min(i0 + 1, 3);
  float frac = fract(scaled);

  float thresh = bayerThreshold(ivec2(cell));
  int chosen = (frac > thresh) ? i1 : i0;

  fragColor = vec4(paletteColor(chosen), 1.0);
}
