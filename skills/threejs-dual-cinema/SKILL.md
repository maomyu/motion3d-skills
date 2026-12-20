---
name: threejs-dual-cinema
description: "One Codebase, Three Deliverables (v3.3): author ONE deterministic Three.js r187+ WebGPU/TSL or WebGL2 scene implementing window.__KINO_RENDER__.seek(t) (max_diff === 0) + --pass beauty|clay|depth|normal delivering (1) a 60fps interactive 3D web hero via Take Control, (2) zero-cost Ultra HD 60fps / 4K launch trailers via Playwright/FFmpeg or WebCodecs, and (3) anti-bleed Clean Clay / Linear Depth / View Normal AI-video 3D camera control masters. Includes 18 TSL optics laws + 6 QuasiRay/real-scene optical disciplines, cliff-free IBL crossfade, HalfFloatType ACES sweeps, and --flicker-audit."
license: MIT
metadata:
  author: Motion3D
  version: "3.3.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: intermediate
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - dual-cinema
    - deterministic-video
    - 4k-60fps
    - threejs
    - webgpu
    - interactive-hero
    - playwright-ffmpeg
---

# Three.js Dual Cinema (v3.3)

> **Outcome:** Author **one** deterministic Three.js (`r187+` WebGPU/TSL or WebGL2) scene exposing `window.__KINO_RENDER__.seek(t)` (`max_diff === 0`) + `--pass beauty|clay|depth|normal` that outputs all three deliverables at `$0`: (1) a live **"Take Control"** 60fps 3D web hero, (2) a true-60fps **Ultra HD / 4K** MP4 master, and (3) **anti-bleed Clean Clay / Linear Depth / View Normal** 3D camera control masters for Seedance, ComfyUI & Kling.
> **Next-Gen Architectural Breakdown Reels:** Pair with [`../cinema-breakdown-reel/SKILL.md`](../cinema-breakdown-reel/SKILL.md) for 18s 4-act process-breakdown films (2D Plan → Wireframe → Clay → Depth → Normal → Live Take Control).
> **Out of Scope:** Raw camera footage editing, NLE color grading, or fragile WebGL2 `material.onBeforeCompile` string patches.

---

## 1. Non-Negotiable Determinism & Optical Guardrails

1. **Pixel-Exact `seek(t)` (`max_diff === 0`):** Zero `Date.now()`, `performance.now()`, `Math.random()`, or un-reset spring state inside `seek(t)`. Hide all interactive buttons ("Take Control", scrubbers) whenever `window.__HEADLESS_CAPTURE__ === true`.
2. **Anti-Bleed Optical Passes:** Non-beauty passes (`clay`, `depth`, `normal`, `wireframe`) MUST strictly isolate beauty sun/lamp/PMREM color bleed and compute exact `mat3` normals for `InstancedMesh` geometry.
3. **Six Behind-the-Scenes Optical Disciplines (v3.3):**
   - Separate **solid refractive lenses/crystals** (`thickness > 0`) from **zero-thickness flat architectural panes**.
   - Use **pure-white `baseColor` + Beer-Lambert volume absorption** on transmissive solids (never muddy tinted diffuse).
   - **Couple albedo inversely into micro-roughness** so crevices read matte while beveled edges hold crisp highlights.
   - **Decouple three light-color bands** (cool sky fill, warm directional sun, `2700K` interior practicals).
   - **Smooth IBL / PMREM transitions + `HalfFloatType` ACES sweeps:** Crossfade lazy HDR PMREM environments smoothly across twilight ramps (zero 1-frame luma cliffs), composite multi-pass sweeps in `HalfFloatType` (`|Δluma| < 1.0`), and never flip `.castShadow` dynamically at runtime.
   - **Regress-and-revert:** Immediately revert any optical tweak that lowers visual cohesion.
4. **Offline & License Hygiene:** Zero external CDNs (`unpkg`, `jsdelivr`, `cdnjs`, `esm.sh`); optional `animejs@^5.0.1` (`animejs/adapters/three`) ONLY (never commercial `@animatorkit/editor`); `DPR <= 2` + hard `cancelAnimationFrame` on `document.hidden` / `kino:pause`.

---

## 2. One-Command Determinism, Flicker QA & Ultra HD / 4K Render

Use [`references/render-4k-mp4.mjs`](references/render-4k-mp4.mjs) (Playwright or zero-dependency Node 22+ Chrome CDP + FFmpeg):

```bash
# 0. Preflight environment check
node references/render-4k-mp4.mjs --check-env

# 1. Verify frame-exact repeatability (must report max_diff === 0)
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --verify-determinism

# 2. Fast 3x2 QA contact sheet + 32-frame temporal flicker heatmap gate
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --qa-sheet out/dual-cinema-qa.png
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --flicker-audit out/flicker-heatmap.png --flicker-frames 32

# 3. Export Ultra HD 60fps (1920x1080 default or native 4K 3840x2160 with --4k)
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --4k --fps 60 --out out/launch-4k-60fps.mp4

# 4. Export anti-bleed AI-video 3D camera control masters (clay / depth / normal)
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --width 1280 --height 720 --fps 24 --pass clay --out out/control-clay.mp4
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --width 1280 --height 720 --fps 24 --pass depth --out out/control-depth.mp4
node references/render-4k-mp4.mjs references/dual-cinema-starter.html --width 1280 --height 720 --fps 24 --pass normal --out out/control-normal.mp4
```

---

## 3. Mandatory Pre-Ship Verification

- `--verify-determinism` reports `max_diff === 0` across beauty and `--pass clay`.
- `--flicker-audit` across `24–48` high-motion frames reports `verdict: "PASS"` (`single_frame_flash_detected === false`).
- Visually inspect `out/dual-cinema-qa.png`, `out/flicker-heatmap.png`, plus a 180° rear elevation & `390×844` mobile check on interactive web heroes.

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/architecture-and-wiring.md`](references/architecture-and-wiring.md) | `seek(t)` + Take Control state machine, 4-beat shot grammar, `brand.json` schema, `WebGPURenderer` wiring, optional MIT `animejs@5` clock, and browser WebCodecs tools |
| [`references/cinematic-optics-tsl-laws.md`](references/cinematic-optics-tsl-laws.md) | 18 WebGPU/TSL optics & anti-flicker laws + 6 v3.3 behind-the-scenes optical & smooth-IBL disciplines |
| [`references/ai-reference-lookdev-loop.md`](references/ai-reference-lookdev-loop.md) | 4-step AI-Reference Look-Dev Loop & 5-Dimension Visual Diff checklist |
| [`references/dual-cinema-starter.html`](references/dual-cinema-starter.html) | 100% offline Tri-Delivery starter (`seek(t)`, Take Control, `--pass beauty\|clay\|depth\|normal`) |
| [`references/threejs-pass-override.mjs`](references/threejs-pass-override.mjs) | Reusable MIT `scene.overrideMaterial` pass controller (`createPassController`) |
| [`references/render-4k-mp4.mjs`](references/render-4k-mp4.mjs) | Deterministic CLI renderer (`--4k`, `--fps 60`, `--pass`, `--qa-sheet`, `--verify-determinism`, `--flicker-audit`, `--config`) |
| [`references/THIRD_PARTY_NOTICE.txt`](references/THIRD_PARTY_NOTICE.txt) | Full MIT attribution notices |
