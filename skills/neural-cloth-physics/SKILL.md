---
name: neural-cloth-physics
description: "Browser-native 60fps deformable cloth and soft-body physics skill combining Apache-2.0 NeDO (~26KB FP16 WebGPU WGSL Compute iterative potential solver) architecture patterns with a zero-dependency WebGL2 XPBD fallback solver (24x24 sub-stepped spring-mass + sphere/cursor collision truncation) so interactive silk, couture, and inflatable-packaging heroes run at 60fps on 100% of browsers with proper Apache-2.0 NOTICE attribution. Use when building reactive cloth, drapery, or soft-body web heroes; not for rigid-body vehicle physics."
license: MIT
metadata:
  author: Motion3D
  version: "3.1.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: advanced
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - neural-cloth
    - nedo
    - xpbd
    - webgpu-compute
    - wgsl
    - soft-body
    - cloth-physics
    - webgl2-fallback
---

# Neural Cloth Physics — NeDO WGSL Compute + WebGL2 XPBD Dual Solver

> **Outcome:** Build tactile silk drapery, luxury couture reveals, architectural wind sails, and inflatable packaging heroes that respond to cursor velocity and 3D sphere colliders at **60fps across 100% of browsers**—pairing Apache-2.0 NeDO (`~26 KB` FP16 WGSL Compute) on WebGPU with a zero-dependency `24×24` sub-stepped WebGL2 XPBD fallback everywhere else.
> **Out of Scope:** Rigid-body vehicle physics, ragdoll skeletons, or WebGPU-only cloth demos that render blank on Safari/Firefox.

---

## 1. Dual-Solver Runtime Contract

Always boot through `createDualClothSolver()` in [`references/cloth-dual-solver.js`](references/cloth-dual-solver.js):

| Runtime Tier | Solver Path | Payload | Frame Budget | Best Use |
|---|---|---|---|---|
| **WebGPU (`navigator.gpu` + Compute)** | NeDO-style FP16 WGSL Compute (`@workgroup_size(64)`, `unpack2x16float`, zero CPU readback) | `~26 KB` FP16 weights | `< 0.9 ms` GPU | High-density couture silk (`48×48`–`96×96`), multi-garment drapes |
| **WebGL2 Fallback (100% Browsers)** | Zero-dep sub-stepped XPBD (`24×24`, `4` substeps, zero GC allocs) | `~7 KB` ESM (`0` WASM, `0` CDN) | `< 1.4 ms` CPU | Guaranteed 60fps silk, banners, packaging heroes on every device |

---

## 2. Tuned Material Presets

| Material Look | `substeps` | `structuralCompliance` | `bendCompliance` | `damping` | `windStrength` | Shading Cue |
|---|---:|---:|---:|---:|---:|---|
| **Liquid Silk** | `4` | `0.00012` | `0.018` | `0.992` | `1.35` | Anisotropic sheen + Fresnel rim (`85/15` cool-warm) |
| **Heavy Couture Velvet** | `4` | `0.00008` | `0.006` | `0.985` | `0.75` | High roughness (`0.72`) + warm grazing sheen |
| **Inflatable Foil Pouch** | `5` | `0.00025` | `0.004` | `0.988` | `0.35` | Internal pressure push (`1.8`) + metallic clearcoat |

---

## 3. Non-Negotiable Stability, Grounding & License Guardrails

- **Anti-Explosion Hygiene:** Clamp `dt <= 1/30` (`0.033s`) and sub-step cleanly so tab resume never explodes vertices; hard-stop physics and `rAF` on `document.hidden` and `kino:pause`.
- **Zero Hot-Loop GC:** Pre-allocate all typed arrays once; zero heap allocations inside `XPBDClothSolver.step()` or `computeNormals()`.
- **Physical Grounding:** Stage cloth on a real brass rail, architectural alcove, or studio plinth with soft contact shadows rather than floating in a bare black void.
- **Dual-Path Verification:** Test BOTH WebGPU (`device` present) and forced WebGL2 fallback (`device: null`) with `0` console errors; preserve [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) for Apache-2.0 NeDO attribution.

---

## 4. Local Instant Preview

```bash
npx serve references
# Open cloth-preview.html over HTTP — drag pointer to ripple silk around sphere collider
```

---

## 5. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/solver-architecture.md`](references/solver-architecture.md) | FP16 NeDO WGSL kernel math, XPBD constraint families, and Three.js/WebGL2 integration snippet |
| [`references/cloth-dual-solver.js`](references/cloth-dual-solver.js) | Complete zero-dependency ESM implementing both `NeDOWebGPUSolver` and `XPBDClothSolver` |
| [`references/cloth-preview.html`](references/cloth-preview.html) | 100% offline runnable interactive silk hero with Silk / Couture / Inflatable presets |
| [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) | Apache-2.0 attribution notice for NeDO neural deformable solver patterns |
