/**
 * Motion3D Tri-Delivery Pass Controller (Three.js r180+ / r187+, MIT License)
 * --------------------------------------------------------------------------
 * Drops into any Three.js WebGLRenderer scene (with full InstancedMesh & SkinnedMesh
 * support via official Three.js shader chunks) — or any WebGPURenderer scene when
 * passing `{ TSL }` from `"three/tsl"` — to unlock `--pass beauty|clay|depth|normal`
 * via `scene.overrideMaterial`, turning one deterministic Three.js codebase into three deliverables:
 *   1) Interactive 60fps 3D web hero
 *   2) 4K deterministic launch trailer (beauty pass)
 *   3) Anti-bleed Clean Clay, Linear Depth & View Normal AI-video control masters
 *
 * WebGL2 Usage (default):
 *   import * as THREE from "three";
 *   import { createPassController } from "./threejs-pass-override.mjs";
 *   const passes = createPassController({ THREE, scene, renderer, depthNear: 1.0, depthFar: 22.0 });
 *   passes.applyPass(window.__KINO_PASS__ || "beauty");
 *
 * WebGPU / TSL Usage:
 *   import * as THREE from "three/webgpu";
 *   import * as TSL from "three/tsl";
 *   const passes = createPassController({ THREE, TSL, scene, renderer, depthNear: 1.0, depthFar: 22.0 });
 */

export const VALID_PASSES = ["beauty", "clay", "depth", "normal"];

export function createPassController({
  THREE,
  TSL = null,
  scene,
  renderer,
  depthNear = 1.0,
  depthFar = 22.0,
  normalSpace = "view",
  hideOverlaySelector = ".typo-layer, [data-kino-overlay]",
} = {}) {
  const isWebGPU = Boolean(renderer && (renderer.isWebGPURenderer || renderer.backend?.isWebGPUBackend));
  if (isWebGPU && !TSL) {
    throw new Error(
      "WebGPURenderer detected: pass `TSL` (import * as TSL from 'three/tsl') into createPassController({ THREE, TSL, scene, renderer }) so depth/normal override materials compile as native WGSL NodeMaterials."
    );
  }

  const savedBeauty = {
    background: scene.background ? scene.background.clone?.() ?? scene.background : null,
    fog: scene.fog || null,
    overrideMaterial: scene.overrideMaterial || null,
    toneMapping: renderer.toneMapping,
    toneMappingExposure: renderer.toneMappingExposure,
    outputColorSpace: renderer.outputColorSpace,
  };

  // Uniform matte alabaster clay (strips all textures, logos & road stripes to prevent AI repaint bleed-through)
  const clayMat = new THREE.MeshStandardMaterial({
    color: 0xdcdfe5,
    roughness: 0.92,
    metalness: 0.0,
  });

  let depthMat;
  let normalMat;
  let uDepthNearNode = null;
  let uDepthFarNode = null;

  if (isWebGPU && TSL) {
    // Native Three.js TSL NodeMaterials for WebGPURenderer (instancing & skinning handled automatically)
    uDepthNearNode = TSL.uniform(depthNear);
    uDepthFarNode = TSL.uniform(depthFar);
    const viewDepth = TSL.positionView.z.negate();
    const dSpan = TSL.max(0.05, uDepthFarNode.sub(uDepthNearNode));
    const dNorm = TSL.clamp(viewDepth.sub(uDepthNearNode).div(dSpan), 0.0, 1.0);
    const invD = TSL.float(1.0).sub(dNorm);

    depthMat = new THREE.MeshBasicNodeMaterial();
    depthMat.colorNode = TSL.vec3(invD, invD, invD);

    const nVec = normalSpace === "world" ? TSL.normalWorld : TSL.normalView;
    normalMat = new THREE.MeshBasicNodeMaterial();
    normalMat.colorNode = nVec.normalize().mul(0.5).add(0.5);
  } else {
    // WebGL2 GLSL ShaderMaterials with full Three.js InstancedMesh & SkinnedMesh chunk support
    depthMat = new THREE.ShaderMaterial({
      uniforms: {
        uDepthNear: { value: depthNear },
        uDepthFar: { value: depthFar },
      },
      vertexShader: `
        #include <common>
        #include <skinning_pars_vertex>
        varying float vViewDepth;
        void main() {
          #include <begin_vertex>
          #include <skinbase_vertex>
          #include <skinning_vertex>
          vec4 mvPosition = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            mvPosition = instanceMatrix * mvPosition;
          #endif
          mvPosition = modelViewMatrix * mvPosition;
          vViewDepth = -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uDepthNear;
        uniform float uDepthFar;
        varying float vViewDepth;
        void main() {
          float d = clamp((vViewDepth - uDepthNear) / max(0.05, uDepthFar - uDepthNear), 0.0, 1.0);
          gl_FragColor = vec4(vec3(1.0 - d), 1.0);
        }
      `,
    });

    normalMat = new THREE.ShaderMaterial({
      uniforms: {
        uWorldSpace: { value: normalSpace === "world" ? 1.0 : 0.0 },
      },
      vertexShader: `
        #include <common>
        #include <skinning_pars_vertex>
        varying vec3 vViewNormal;
        varying vec3 vWorldNormal;
        void main() {
          #include <beginnormal_vertex>
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          vec3 nLocal = objectNormal;
          #ifdef USE_INSTANCING
            nLocal = mat3(instanceMatrix) * nLocal;
          #endif
          vViewNormal = normalize(normalMatrix * nLocal);
          vWorldNormal = normalize(mat3(modelMatrix) * nLocal);
          #include <begin_vertex>
          #include <skinning_vertex>
          vec4 mvPosition = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            mvPosition = instanceMatrix * mvPosition;
          #endif
          mvPosition = modelViewMatrix * mvPosition;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uWorldSpace;
        varying vec3 vViewNormal;
        varying vec3 vWorldNormal;
        void main() {
          vec3 n = mix(normalize(vViewNormal), normalize(vWorldNormal), uWorldSpace);
          gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
        }
      `,
    });
  }

  let currentPass = "beauty";

  function toggleOverlays(hide) {
    if (typeof document === "undefined" || !hideOverlaySelector) return;
    document.querySelectorAll(hideOverlaySelector).forEach((el) => {
      el.style.visibility = hide ? "hidden" : "";
    });
  }

  function applyPass(passName = "beauty") {
    const p = String(passName || "beauty").toLowerCase();
    currentPass = VALID_PASSES.includes(p) ? p : "beauty";

    if (currentPass === "clay") {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      if (savedBeauty.outputColorSpace !== undefined) renderer.outputColorSpace = savedBeauty.outputColorSpace;
      scene.background = new THREE.Color(0xcfd4dc);
      scene.fog = new THREE.Fog(0xcfd4dc, Math.max(12, depthFar * 0.7), Math.max(36, depthFar * 2.1));
      scene.overrideMaterial = clayMat;
      toggleOverlays(true);
    } else if (currentPass === "depth") {
      renderer.toneMapping = THREE.NoToneMapping;
      if (isWebGPU && THREE.LinearSRGBColorSpace) renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      scene.background = new THREE.Color(0x000000);
      scene.fog = null;
      scene.overrideMaterial = depthMat;
      toggleOverlays(true);
    } else if (currentPass === "normal") {
      renderer.toneMapping = THREE.NoToneMapping;
      if (isWebGPU && THREE.LinearSRGBColorSpace) renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      scene.background = new THREE.Color(normalSpace === "world" ? 0x808080 : 0x8080ff);
      scene.fog = null;
      scene.overrideMaterial = normalMat;
      toggleOverlays(true);
    } else {
      renderer.toneMapping = savedBeauty.toneMapping;
      renderer.toneMappingExposure = savedBeauty.toneMappingExposure;
      if (savedBeauty.outputColorSpace !== undefined) renderer.outputColorSpace = savedBeauty.outputColorSpace;
      scene.background = savedBeauty.background;
      scene.fog = savedBeauty.fog;
      scene.overrideMaterial = savedBeauty.overrideMaterial;
      toggleOverlays(false);
    }
    return currentPass;
  }

  return {
    applyPass,
    getPass: () => currentPass,
    setDepthRange(near, far) {
      const n = Math.max(0.05, Number(near) || 1.0);
      const f = Math.max(n + 0.5, Number(far) || 22.0);
      if (uDepthNearNode && uDepthFarNode) {
        uDepthNearNode.value = n;
        uDepthFarNode.value = f;
      } else {
        depthMat.uniforms.uDepthNear.value = n;
        depthMat.uniforms.uDepthFar.value = f;
      }
    },
    dispose() {
      clayMat.dispose();
      depthMat.dispose();
      normalMat.dispose();
    },
  };
}
