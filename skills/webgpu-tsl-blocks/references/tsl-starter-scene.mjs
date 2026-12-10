/**
 * Motion3D WebGPU + TSL Starter Scene (Three.js r187+)
 * Zero external CDN imports — designed for local Vite / Next.js / Rollup builds
 * with strict named tree-shaking to keep initial JS <= 220 KB gz.
 *
 * Features:
 *   - Hardware-tier auto-scaling via MIT GPUTierDetector (`desktop` / `mobile` / `weak` / `fallback`)
 *   - Async `await renderer.init()` + `await renderer.compileAsync(scene, camera)` with unmount-race disposal guard
 *   - Automatic WebGPU (WGSL) -> WebGL2 (GLSL) surface compilation + backend telemetry
 *   - 4 switchable TSL node materials: liquid-glass, holo-foil, noise-dissolve, studio-obsidian
 *   - ACESFilmicToneMapping + 85/15 cool-warm procedural PMREM studio softbox (zero .hdr fetch)
 *   - DPR <= 2, hard `renderer.setAnimationLoop(null)` on document.hidden & kino:pause, full dispose()
 *
 * Usage:
 *   import { mountTslStarterScene } from "./tsl-starter-scene.mjs";
 *   const handle = await mountTslStarterScene(document.getElementById("stage"), { preset: "liquid-glass" });
 *   handle.setPreset("holo-foil");
 *   // On unmount: handle.dispose();
 */

import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalNodeMaterial,
  MeshStandardNodeMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  TorusKnotGeometry,
  WebGPURenderer,
} from "three/webgpu";

import {
  Discard,
  Fn,
  cos,
  dot,
  float,
  mix,
  normalView,
  positionLocal,
  positionViewDirection,
  sin,
  smoothstep,
  time,
  uniform,
  vec3,
} from "three/tsl";

function buildProceduralStudioEnv(renderer) {
  const pmrem = new PMREMGenerator(renderer);
  const envScene = new Scene();
  envScene.background = new Color(0x090c14);

  const panels = [
    { pos: [0, 8, 2], rot: [Math.PI / 2, 0, 0], size: [12, 8], color: 0xeef5ff, intensity: 2.2 }, // 85% cool overhead key
    { pos: [9, 3, 4], rot: [0, -Math.PI / 2, 0], size: [8, 6], color: 0xcfe2ff, intensity: 1.3 }, // cool fill strip
    { pos: [-8, 2, -5], rot: [0, Math.PI / 3, 0], size: [7, 5], color: 0xffb26e, intensity: 1.65 }, // 15% warm rim kicker
  ];

  const temp = [];
  for (const p of panels) {
    const g = new PlaneGeometry(p.size[0], p.size[1]);
    const m = new MeshBasicMaterial({ color: new Color(p.color).multiplyScalar(p.intensity), side: DoubleSide });
    const mesh = new Mesh(g, m);
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
    envScene.add(mesh);
    temp.push(g, m);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  for (const item of temp) item.dispose();
  pmrem.dispose();
  return rt;
}

export function createTslMaterialPresets() {
  // 1. Liquid Glass Refraction
  const uRipple = uniform(0.036);
  const liquidGlass = new MeshPhysicalNodeMaterial({
    color: 0xd9ecff,
    transmission: 0.94,
    thickness: 1.35,
    ior: 1.48,
    roughness: 0.06,
    metalness: 0.0,
    dispersion: 0.32,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  liquidGlass.positionNode = Fn(() => {
    const p = positionLocal.toVar();
    const w = sin(p.x.mul(3.6).add(time.mul(1.7)))
      .mul(cos(p.y.mul(3.2).sub(time.mul(1.3))))
      .mul(uRipple);
    p.z.addAssign(w);
    return p;
  })();
  const glassFresnel = float(1.0).sub(dot(normalView, positionViewDirection).clamp(0.0, 1.0)).pow(3.2);
  liquidGlass.emissiveNode = mix(vec3(0.0), vec3(0.55, 0.82, 1.0), glassFresnel.mul(0.28));

  // 2. Thin-Film Holographic Foil
  const holoFoil = new MeshPhysicalNodeMaterial({ metalness: 0.92, roughness: 0.16, clearcoat: 0.9 });
  holoFoil.colorNode = Fn(() => {
    const ndotv = dot(normalView, positionViewDirection).clamp(0.0, 1.0);
    const phase = float(1.0).sub(ndotv).mul(7.0).add(positionLocal.y.mul(2.0)).add(time.mul(0.8));
    const spectrum = cos(phase.add(vec3(0.0, 2.094, 4.188))).mul(0.5).add(0.5);
    return mix(vec3(0.11, 0.13, 0.18), spectrum, float(0.75));
  })();

  // 3. Noise Dissolve / Phase Reveal
  const uDissolve = uniform(0.32);
  const noiseDissolve = new MeshStandardNodeMaterial({ color: 0x151a24, metalness: 0.72, roughness: 0.26 });
  const fbmField = Fn(() => {
    const p = positionLocal.mul(3.0);
    const n1 = sin(p.x).mul(cos(p.y)).mul(sin(p.z));
    const n2 = sin(dot(p, vec3(2.2, -1.8, 2.5))).mul(0.5);
    return n1.add(n2).mul(0.35).add(0.5);
  });
  noiseDissolve.opacityNode = Fn(() => {
    const n = fbmField();
    Discard(n.lessThan(uDissolve));
    return float(1.0);
  })();
  noiseDissolve.emissiveNode = Fn(() => {
    const n = fbmField();
    const edge = float(1.0).sub(smoothstep(uDissolve, uDissolve.add(0.09), n));
    return vec3(0.85, 0.97, 0.42).mul(edge.mul(3.0));
  })();

  // 4. Studio Brushed Obsidian (fallback reference PBR)
  const studioObsidian = new MeshPhysicalNodeMaterial({
    color: 0x161b25,
    metalness: 0.86,
    roughness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
  });

  return {
    materials: {
      "liquid-glass": liquidGlass,
      "holo-foil": holoFoil,
      "noise-dissolve": noiseDissolve,
      "studio-obsidian": studioObsidian,
    },
    uniforms: { uRipple, uDissolve },
  };
}

export async function mountTslStarterScene(container, options = {}) {
  const { preset = "liquid-glass", forceWebGL = false, tierOverride = "auto", GPUTierDetectorClass = null } = options;

  // Hardware tier classification via injected GPUTierDetector (from threejs-60fps-craft)
  // or lightweight standalone WebGPU / mobile probe (avoids cross-skill relative imports when installed standalone)
  let detectedTier = tierOverride !== "auto" ? tierOverride : "desktop";
  if (tierOverride === "auto") {
    const Det = GPUTierDetectorClass;
    if (Det) {
      try {
        const res = await new Det(["fallback", "weak", "mobile", "desktop"]).detect();
        if (res?.deviceClass) detectedTier = res.deviceClass;
      } catch {
        detectedTier = typeof navigator !== "undefined" && navigator.gpu ? "desktop" : "fallback";
      }
    } else if (typeof navigator === "undefined" || !navigator.gpu) {
      detectedTier = "fallback";
    } else {
      const ua = String(navigator.userAgent || "");
      const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
      detectedTier = isMobile ? "mobile" : "desktop";
    }
  }
  const useForceWebGL = forceWebGL || detectedTier === "weak" || detectedTier === "fallback";

  let disposed = false;
  let initialized = false;
  let paused = false;
  let lastNow = performance.now();

  const width = Math.max(1, container.clientWidth || window.innerWidth);
  const height = Math.max(1, container.clientHeight || window.innerHeight);

  const renderer = new WebGPURenderer({ antialias: detectedTier !== "weak", alpha: true, forceWebGL: useForceWebGL, powerPreference: "high-performance" });
  const dprCap = detectedTier === "mobile" ? 1.5 : detectedTier === "weak" ? 1.25 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  await renderer.init();
  if (disposed) {
    renderer.dispose();
    return null;
  }
  initialized = true;
  container.appendChild(renderer.domElement);

  const isWebGPU = Boolean(renderer.backend && renderer.backend.isWebGPUBackend);
  const scene = new Scene();
  scene.background = new Color(0x070a10);

  const envRT = buildProceduralStudioEnv(renderer);
  scene.environment = envRT.texture;

  // 85/15 Cool-Warm Studio Lighting Rig
  const hemi = new HemisphereLight(0xdbe9ff, 0x121622, 0.48);
  const key = new DirectionalLight(0xeaf2ff, 2.2);
  key.position.set(5.5, 8.0, 6.0);
  const rim = new DirectionalLight(0xffb36b, 1.0);
  rim.position.set(-4.0, 4.5, -6.5);
  scene.add(hemi, key, rim);

  const camera = new PerspectiveCamera(40, width / height, 0.1, 50);
  camera.position.set(0, 0.35, 4.4);
  camera.lookAt(0, 0, 0);

  const geometry = new TorusKnotGeometry(1.0, 0.32, 160, 32);
  const { materials, uniforms } = createTslMaterialPresets();
  const heroMesh = new Mesh(geometry, materials[preset] || materials["liquid-glass"]);
  scene.add(heroMesh);

  // Compile WGSL/GLSL pipelines ahead of first visible frame (Poster-First zero-flash boot)
  if (typeof renderer.compileAsync === "function") {
    await renderer.compileAsync(scene, camera);
    if (disposed) {
      geometry.dispose();
      for (const m of Object.values(materials)) m.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
      return { backend: isWebGPU ? "webgpu" : "webgl2", tier: detectedTier, setPreset() {}, setDissolve() {}, dispose() {} };
    }
  }

  let targetRotY = 0;
  let targetRotX = 0;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = nx * 0.45;
    targetRotX = ny * 0.28;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const resizeObserver = new ResizeObserver((entries) => {
    const rect = entries[0]?.contentRect;
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setSize(Math.round(rect.width), Math.round(rect.height), false);
  });
  resizeObserver.observe(container);

  function stopPump() {
    renderer.setAnimationLoop(null);
  }

  function startPump() {
    if (!initialized || disposed || paused || document.hidden) return;
    lastNow = performance.now();
    renderer.setAnimationLoop((now) => {
      if (disposed || paused || document.hidden) {
        stopPump();
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) * 0.001));
      lastNow = now;
      const damp = 1 - Math.exp(-7.5 * dt);
      if (!reducedMotion) {
        heroMesh.rotation.y += dt * 0.38;
      }
      heroMesh.rotation.x += (targetRotX - heroMesh.rotation.x) * damp;
      heroMesh.position.x += (targetRotY * 0.25 - heroMesh.position.x) * damp;

      // Gentle breathing dissolve wave when noise-dissolve preset is active
      if (heroMesh.material === materials["noise-dissolve"] && !reducedMotion) {
        uniforms.uDissolve.value = 0.28 + Math.sin(now * 0.0012) * 0.22;
      }
      renderer.render(scene, camera);
    });
  }

  const onVis = () => (document.hidden ? stopPump() : startPump());
  const onKinoPause = (ev) => {
    paused = Boolean(ev?.detail?.paused ?? true);
    if (paused) stopPump();
    else startPump();
  };
  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("kino:pause", onKinoPause);

  startPump();

  return {
    backend: isWebGPU ? "webgpu" : "webgl2",
    tier: detectedTier,
    setPreset(name) {
      if (materials[name]) heroMesh.material = materials[name];
    },
    setDissolve(v) {
      uniforms.uDissolve.value = Math.max(0, Math.min(1, Number(v) || 0));
    },
    dispose() {
      disposed = true;
      stopPump();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("kino:pause", onKinoPause);
      geometry.dispose();
      for (const m of Object.values(materials)) m.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
