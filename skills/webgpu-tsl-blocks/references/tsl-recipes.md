# WebGPU + TSL Studio Block Recipes (v3.1)

Complete `three/tsl` & `three/webgpu` code recipes migrated from `webgpu-tsl-blocks/SKILL.md` for on-demand loading.

---

## Recipe 1 — XeGTAO Studio Stage via `builtinAOContext` (`@motion3d/tsl-fast-gtao-stage`)

Feeds half-resolution `XeGTAONode` (2 slices × 3 steps + single-pass SVGF temporal denoising) into `builtinAOContext` so AO attenuates ONLY indirect/ambient light while direct key specular highlights stay crisp:

```js
import { RenderPipeline } from "three/webgpu";
import { pass, context, builtinAOContext } from "three/tsl";
import { xeGTAO } from "three-advanced-techniques/rendering/ambient-occlusion/XeGTAONode.js";

export async function createStudioXeGTAOPipeline(renderer, scene, camera) {
  const prePass = pass(scene, camera);
  prePass.contextNode = context({ getAO: null });

  const occlusion = xeGTAO(prePass.getTextureNode("depth"), camera, {
    radius: 0.55,
    resolutionScale: 0.5,
  });

  const scenePass = pass(scene, camera);
  scenePass.contextNode = builtinAOContext(occlusion.getMaterialAONode());

  const pipeline = new RenderPipeline(renderer);
  pipeline.outputNode = scenePass.getTextureNode("output");
  await occlusion.compileAsync(renderer);
  await renderer.compileAsync(scene, camera);
  return { pipeline, occlusion };
}
```

---

## Recipe 2 — 8-Pass Selective HDR Bloom (`@motion3d/tsl-chromatic-bloom-hero`)

~33% less memory bandwidth than 12-pass Unreal Bloom; isolated strictly to `emissive` MRT so studio walls and typography never halo:

```js
import { RenderPipeline } from "three/webgpu";
import { pass, mrt, output, emissive } from "three/tsl";
import { bloom } from "three-advanced-techniques/rendering/bloom/BloomNode.js";

export async function create8PassSelectiveBloom(renderer, scene, camera) {
  const scenePass = pass(scene, camera);
  scenePass.setMRT(mrt({ output, emissive }));

  const colorNode = scenePass.getTextureNode("output");
  const emissiveNode = scenePass.getTextureNode("emissive");
  const bloomNode = bloom(emissiveNode, { strength: 0.88, radius: 0.52, threshold: 0.14 });

  const pipeline = new RenderPipeline(renderer);
  pipeline.outputNode = colorNode.add(bloomNode);
  await bloomNode.compileAsync(renderer);
  return { pipeline, bloomNode };
}
```

---

## Recipe 3 — Softbox Area Light Soft Shadows (`@motion3d/tsl-softbox-shadow` · Compute/Storage)

Variable-penumbra shadows from `RectAreaLight` on WebGPU with a calibrated studio directional PCF fallback on WebGL2:

```js
import { RectAreaLight, DirectionalLight } from "three/webgpu";
import { RectAreaLightShadow } from "three-advanced-techniques/rendering/area-light/RectAreaLightShadow.js";

export async function createSoftboxRig(renderer, scene, camera) {
  const isWebGPU = Boolean(renderer.backend?.isWebGPUBackend);
  const softbox = new RectAreaLight(0xfff6ea, 5.5, 4.2, 2.6);
  softbox.position.set(1.6, 4.4, 2.2);
  softbox.lookAt(0, 0.5, 0);
  scene.add(softbox);

  if (isWebGPU) {
    const areaShadow = new RectAreaLightShadow(softbox, { rayLength: 5.5, mapSize: 1024 });
    await areaShadow.compileAsync(renderer, scene, camera);
    return {
      mode: "webgpu-rect-shadow",
      renderFrame: () => {
        areaShadow.render(renderer, scene, camera);
        renderer.render(scene, camera);
      },
      dispose: () => areaShadow.dispose(),
    };
  }

  const key = new DirectionalLight(0xfff6ea, 2.35);
  key.position.copy(softbox.position);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 4.5;
  scene.add(key);
  return {
    mode: "webgl2-pcf-fallback",
    renderFrame: () => renderer.render(scene, camera),
    dispose: () => key.dispose(),
  };
}
```

---

## Recipe 4 — 2026 Newton-Method SSR (`@motion3d/tsl-newton-ssr` · Fragment-Safe)

```js
import { RenderPipeline } from "three/webgpu";
import { pass, mrt, output, velocity } from "three/tsl";
import { ssr, ssrGBuffer, ssrComposite } from "three-advanced-techniques/rendering/screen-space-reflections/SSRNode.js";

export async function createNewtonSSRPipeline(renderer, scene, camera) {
  const scenePass = pass(scene, camera, { samples: 0 });
  scenePass.setMRT(mrt({ output, velocity, ...ssrGBuffer() }));
  const color = scenePass.getTextureNode("output");
  const reflections = ssr(color, scenePass, { thickness: 0.18, blurScale: 0.85, smear: 1.4 });

  const pipeline = new RenderPipeline(renderer);
  pipeline.outputNode = ssrComposite(color, reflections, scene.environment);
  await reflections.compileAsync(renderer);
  return { pipeline, reflections };
}
```

---

## Recipe 5 — 0.5× TAAU Upscaler (`@motion3d/tsl-taau-upscaler` · Fragment-Safe)

Shades 25% of pixels (`resolutionScale = 0.5`) on mobile GPUs and reconstructs crisp edges via Halton subpixel jitter + YCoCg variance clamping:

```js
import { RenderPipeline } from "three/webgpu";
import { pass, mrt, output, velocity, renderOutput } from "three/tsl";
import { taau } from "three-advanced-techniques/rendering/taau/TAAUNode.js";

export async function createTAAUPipeline(renderer, scene, camera, scale = 0.5) {
  const scenePass = pass(scene, camera, { samples: 0 });
  scenePass.setMRT(mrt({ output, velocity }));
  scenePass.setResolutionScale(scale);

  const taauNode = taau(
    scenePass.getTextureNode("output"),
    scenePass.getTextureNode("depth"),
    scenePass.getTextureNode("velocity"),
    camera,
    { maxAccumulation: 24 }
  );
  const pipeline = new RenderPipeline(renderer);
  pipeline.outputNode = renderOutput(taauNode.getTextureNode());
  await taauNode.compileAsync(renderer);
  return { pipeline, taauNode };
}
```

---

## Recipes 6–8 — Compute / Storage Modules (Mandatory `isWebGPUBackend` Guard)

- **Depth-Aware Tile Motion Blur (`@motion3d/tsl-motion-blur`):** 32×32 tile-max McGuire/CoD:AW reconstruction (zero cost on static tiles, zero foreground sky bleed) on WebGPU; depth-weighted WebGL2 fallback.
- **Anti-Interpenetration Soft Strand/Cable Physics (`@motion3d/tsl-strand-physics`):** `NoodleSimulation` (XPBD + Discrete Elastic Rods + Offset Geometric Contact) on WebGPU; deterministic zero-GC XPBD Verlet tube fallback on WebGL2.
- **3D Mesh Surface Reaction-Diffusion (`@motion3d/tsl-reaction-diffusion`):** `ReactionDiffusionSimulation2D` (Gray-Scott PDE directly on indexed triangle meshes with raycast brush) on WebGPU; procedural multi-octave TSL/GLSL relief fallback on WebGL2.

---

## Recipe 9 (Optional) — Pure-MIT `animejs@5` External Clock for `UniformNode` & `InstancedMesh`

Never install commercial `@animatorkit/editor`; use strictly pure MIT `animejs@^5.0.1`:

```js
import { uniform } from "three/tsl";
import { createTimeline, stagger, engine } from "animejs";
import { getInstances, commitChanges } from "animejs/adapters/three";

engine.useDefaultMainLoop = false;
const uDissolve = uniform(0);
const tl = createTimeline({ autoplay: false })
  .add(uDissolve, { value: [0, 1], duration: 1600, ease: "inOutQuad" }, 0)
  .add(getInstances(instancedMesh), { scale: [0.2, 1], delay: stagger(18), duration: 900 }, 120);

export function updateAt(tSec) {
  const ms = tSec * 1000;
  tl.seek(ms);
  engine.update(ms);
  commitChanges(instancedMesh);
}
```
