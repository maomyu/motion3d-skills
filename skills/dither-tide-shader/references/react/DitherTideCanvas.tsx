'use client';

import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `#version 300 es
precision highp float;

void main() {
  vec2 pos = vec2(
    float((gl_VertexID & 1) << 2) - 1.0,
    float((gl_VertexID & 2) << 1) - 1.0
  );
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uCellSize;
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform float uPointerEnergy;
uniform vec2 uRippleOrigin;
uniform float uRippleAge;
uniform float uRippleAmp;

out vec4 fragColor;

const float LOOP_DURATION = 10.0;
const float TWO_PI = 6.283185307179586;

vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
float mod289(float x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
float permute(float x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float taylorInvSqrt(float r) { return 1.79284291400159 - 0.85373472095314 * r; }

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

vec3 paletteColor(int idx) {
  if (idx <= 0) return vec3(0.04705882, 0.04705882, 0.05098039); // #0C0C0D Obsidian Void
  if (idx == 1) return vec3(0.23921569, 0.16470588, 0.99607843); // #3D2AFE Electric Ultramarine
  if (idx == 2) return vec3(0.99215686, 0.34901961, 0.12549020); // #FD5920 Blaze Vermilion
  return vec3(0.94901961, 0.93333333, 0.89803922);               // #F2EEE5 Warm Bone
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy / uCellSize);
  vec2 cellCenter = (cell + 0.5) * uCellSize;
  float minDim = min(uResolution.x, uResolution.y);
  vec2 uv = (cellCenter - 0.5 * uResolution) / minDim;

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

  const mat2 VIEW_FRAME = mat2(-0.971186, -0.238323, -0.238323, 0.971186);
  vec2 p = VIEW_FRAME * pUv * 0.778;

  float phase = fract(uTime / LOOP_DURATION);
  float theta = TWO_PI * phase + 3.972;
  vec2 tLoop1 = vec2(cos(theta), sin(theta)) * 1.074;
  vec2 tLoop2 = vec2(cos(theta + 1.15), sin(theta + 1.15)) * 1.00956;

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

  float f = fbmDensity(p + 1.729 * r + SEED_Q * 0.5 + vec2(-2.1, 3.4), tLoop1 * 1.04 + vec2(-2.6, 5.1));
  float raw = f + 0.14 * (r.x - 0.60 * q.y) + 0.004 + rippleBoost;

  float v = clamp((raw + 0.405) / 0.810, 0.0, 1.0);
  v = clamp(mix(v, smoothstep(0.0, 1.0, v), 0.115), 0.0, 1.0);

  float scaled = v * 3.0;
  int i0 = int(floor(scaled));
  int i1 = min(i0 + 1, 3);
  float frac = fract(scaled);

  float thresh = bayerThreshold(ivec2(cell));
  int chosen = (frac > thresh) ? i1 : i0;

  fragColor = vec4(paletteColor(chosen), 1.0);
}
`;

export interface DitherTideCanvasProps {
  className?: string;
  style?: React.CSSProperties;
  /** Enable subtle pointer advection and click ripple (default: true) */
  interactive?: boolean;
  /** Optional integer override for dither cell pixel size (1-10). Omit for DPR-adaptive ~640 cols */
  cellSize?: number | null;
  /** Animation speed multiplier (default: 1) */
  speed?: number;
  /** Pause playback (default: false) */
  paused?: boolean;
  /** Optional foreground content rendered over the WebGL2 canvas */
  children?: React.ReactNode;
}

const LOOP_DURATION = 10.0;
const TARGET_LOGICAL_COLUMNS = 640.0;

/**
 * Dither Tide — Zero-dependency 60fps WebGL2 4x4 Bayer ordered-dither fluid shader.
 * Drop directly into Next.js App Router, Vite, or any React 18/19 project (MIT License).
 */
export function DitherTideCanvas({
  className,
  style,
  interactive = true,
  cellSize = null,
  speed = 1,
  paused = false,
  children,
}: DitherTideCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({ interactive, cellSize, speed, paused });
  propsRef.current = { interactive, cellSize, speed, paused };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let contextLost = false;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Unable to allocate WebGL shader');
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`Shader compilation failed: ${log}`);
      }
      return shader;
    };

    const initProgram = () => {
      if (vao) {
        gl.deleteVertexArray(vao);
        vao = null;
      }
      if (program) {
        gl.deleteProgram(program);
        program = null;
      }
      const vert = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      const frag = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const prog = gl.createProgram();
      if (!prog) throw new Error('Unable to create WebGL program');
      gl.attachShader(prog, vert);
      gl.attachShader(prog, frag);
      gl.linkProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(prog);
        gl.deleteProgram(prog);
        throw new Error(`Program link failed: ${log}`);
      }
      program = prog;
      vao = gl.createVertexArray();
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      uniforms = {
        uResolution: gl.getUniformLocation(program, 'uResolution'),
        uTime: gl.getUniformLocation(program, 'uTime'),
        uCellSize: gl.getUniformLocation(program, 'uCellSize'),
        uPointer: gl.getUniformLocation(program, 'uPointer'),
        uPointerVel: gl.getUniformLocation(program, 'uPointerVel'),
        uPointerEnergy: gl.getUniformLocation(program, 'uPointerEnergy'),
        uRippleOrigin: gl.getUniformLocation(program, 'uRippleOrigin'),
        uRippleAge: gl.getUniformLocation(program, 'uRippleAge'),
        uRippleAmp: gl.getUniformLocation(program, 'uRippleAmp'),
      };
    };

    initProgram();

    let pixelWidth = 1;
    let pixelHeight = 1;
    const resize = () => {
      if (contextLost) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pixelWidth = Math.max(1, Math.round((rect.width || window.innerWidth) * dpr));
      pixelHeight = Math.max(1, Math.round((rect.height || window.innerHeight) * dpr));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      gl.viewport(0, 0, pixelWidth, pixelHeight);
    };
    resize();

    const state = {
      pointerX: 0,
      pointerY: 0,
      hasPointer: false,
      velX: 0,
      velY: 0,
      energy: 0,
      down: false,
      rippleX: 0,
      rippleY: 0,
      rippleAge: 0,
      rippleAmp: 0,
    };

    const toUV = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const minDim = Math.min(w, h);
      return {
        x: (clientX - rect.left - 0.5 * w) / minDim,
        y: (0.5 * h - (clientY - rect.top)) / minDim,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!propsRef.current.interactive) return;
      const uv = toUV(e.clientX, e.clientY);
      if (!state.hasPointer) {
        state.pointerX = uv.x;
        state.pointerY = uv.y;
        state.hasPointer = true;
        return;
      }
      const dx = uv.x - state.pointerX;
      const dy = uv.y - state.pointerY;
      const dist = Math.hypot(dx, dy);
      state.pointerX = uv.x;
      state.pointerY = uv.y;
      const boost = state.down ? 1.85 : 1.0;
      state.velX = state.velX * 0.55 + Math.max(-0.25, Math.min(0.25, dx * 6.5 * boost)) * 0.45;
      state.velY = state.velY * 0.55 + Math.max(-0.25, Math.min(0.25, dy * 6.5 * boost)) * 0.45;
      state.energy = Math.min(1.0, state.energy + Math.min(0.45, dist * 9.0 * boost));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!propsRef.current.interactive) return;
      state.down = true;
      const uv = toUV(e.clientX, e.clientY);
      state.pointerX = uv.x;
      state.pointerY = uv.y;
      state.hasPointer = true;
      state.energy = Math.min(1.0, state.energy + 0.35);
      state.rippleX = uv.x;
      state.rippleY = uv.y;
      state.rippleAge = 0;
      state.rippleAmp = 0.85;
    };

    const onPointerUp = () => { state.down = false; };
    const onPointerLeave = () => { state.down = false; state.hasPointer = false; };

    const onContextLost = (e: Event) => { e.preventDefault(); contextLost = true; };
    const onContextRestored = () => { contextLost = false; initProgram(); resize(); };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionScale = reducedMotionQuery.matches ? 0.15 : 1.0;
    const onMotionChange = (e: MediaQueryListEvent) => { motionScale = e.matches ? 0.15 : 1.0; };
    reducedMotionQuery.addEventListener?.('change', onMotionChange);

    let simTime = 0;
    let lastMs = performance.now();
    let rafId: number | null = null;

    const draw = () => {
      if (contextLost || !program) return;
      const override = propsRef.current.cellSize;
      const cellPx =
        override !== null && override !== undefined
          ? Math.max(1, Math.min(10, Number(override)))
          : Math.max(2, Math.floor(pixelWidth / TARGET_LOGICAL_COLUMNS + 0.5));

      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(uniforms.uResolution, pixelWidth, pixelHeight);
      gl.uniform1f(uniforms.uTime, simTime);
      gl.uniform1f(uniforms.uCellSize, cellPx);
      gl.uniform2f(uniforms.uPointer, state.pointerX, state.pointerY);
      gl.uniform2f(uniforms.uPointerVel, state.velX, state.velY);
      gl.uniform1f(uniforms.uPointerEnergy, propsRef.current.interactive ? state.energy : 0);
      gl.uniform2f(uniforms.uRippleOrigin, state.rippleX, state.rippleY);
      gl.uniform1f(uniforms.uRippleAge, state.rippleAge);
      gl.uniform1f(uniforms.uRippleAmp, propsRef.current.interactive ? state.rippleAmp : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (nowMs: number) => {
      rafId = null;
      if (document.hidden) return;
      const dt = Math.min(0.05, Math.max(0, (nowMs - lastMs) * 0.001));
      lastMs = nowMs;

      if (!propsRef.current.paused) {
        simTime = (simTime + dt * motionScale * propsRef.current.speed) % LOOP_DURATION;
      }
      if (state.energy > 0) {
        state.energy *= Math.exp(-dt * (state.down ? 1.6 : 3.2));
        state.velX *= Math.exp(-dt * 4.5);
        state.velY *= Math.exp(-dt * 4.5);
        if (state.energy < 0.0005) { state.energy = 0; state.velX = 0; state.velY = 0; }
      }
      if (state.rippleAmp > 0) {
        state.rippleAge += dt;
        state.rippleAmp *= Math.exp(-dt * 2.1);
        if (state.rippleAmp < 0.0005) state.rippleAmp = 0;
      }

      draw();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId === null && !document.hidden) {
        lastMs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const onVisChange = () => { if (document.hidden) stop(); else { draw(); start(); } };
    document.addEventListener('visibilitychange', onVisChange);

    draw();
    start();

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
      if (vao) gl.deleteVertexArray(vao);
      if (program) gl.deleteProgram(program);
    };
  }, []);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0C0C0D',
        ...style,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(120% 90% at 18% 15%, #3D2AFE 0%, transparent 55%), radial-gradient(100% 80% at 82% 78%, #FD5920 0%, transparent 52%), #0C0C0D',
        }}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Dither Tide — 4-color ordered dither fluid WebGL2 shader"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
      {children ? (
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      ) : null}
    </div>
  );
}

export const DitherTide = DitherTideCanvas;
export default DitherTideCanvas;
