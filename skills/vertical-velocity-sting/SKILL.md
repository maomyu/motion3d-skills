---
name: vertical-velocity-sting
description: "Direct a 12s 9:16 vertical UI motion sting featuring macro card push-ins, deterministic typing, oversized tabular metric rolls, and cursor popover animations. Self-contained offline starter + deterministic 1080x1920 MP4 renderer. Use when making Reels, Shorts, or X/TikTok SaaS promos; not for desktop dashboards or long tutorials."
license: MIT
metadata:
  author: Motion3D
  version: "2.1.0"
  pillar: video-skills
  skill_group: commercial
  category: social-short
  difficulty: intermediate
  tier: free
  aspect_ratio: "9:16"
  resolution: "1080x1920"
  default_duration_s: 12
  render_protocol: window.__KINO_RENDER__
  tags:
    - vertical-video
    - reels
    - shorts
    - ui-motion
    - saas-promo
    - html-to-mp4
---

# Vertical Velocity Sting

> **Outcome:** Direct and locally render a deterministic **9:16 · `1080×1920` · 12s** vertical UI micro-choreography sting for Reels, Shorts, TikTok, and X: geometric emblem pulse → `1.38×` macro card push-in with deterministic typing → oversized `156px` metric snap → staggered nav alignment lock → bezier cursor popover click → seamless loop outro.
> **Out of Scope:** Wide desktop BI dashboards, dense multi-panel recordings, or 30s+ narrated tutorials.

---

## 1. Brief & Parameter Contract (`--config app-config.json`)

| Field | Type | Default Example | Constraints |
|---|---|---|---|
| `brandName` | `string` | `"VOLTIX"` | Primary wordmark (3–10 chars recommended) |
| `taglineLead` / `taglineTail` | `string` | `"Every signal,"` / `" in one place."` | Two-tone outro tagline |
| `palette` | `string` | `"cobalt-studio"` | `cobalt-studio` · `tangerine-paper` · `obsidian-volt` (or `customColors`) |
| `cardTitle` / `typedHandle` / `cardButton` | `string` | `"Quick access"` / `"studio@voltix.io"` / `"Continue"` | Shot 2 macro card & typed input |
| `metricLabel` / `metricTarget` | `string` / `number` | `"Assets in your vault"` / `14820` | Shot 3 oversized `tabular-nums` snap |
| `navItems` / `navActiveIndex` | `string[]` / `number` | 5 short labels / `2` | Strictly `<= 5` concise nav labels |
| `ctaLabel` / `popoverItems` | `string` / `string[]` | `"+ Create"` / 3 short actions | Strictly `<= 3` dropdown items |

---

## 2. Hard Visual & Safe-Zone Guardrails

- **9:16 Social Safe Zone:** Keep all primary visuals strictly inside `18%–76%` vertical height and `>= 8%` horizontal margin so platform captions and right-rail buttons never cover copy.
- **Frame-0 Feed Hook & Zero Zoom Crop:** At `t = 0.00s`, brand emblem and wordmark are immediately legible (zero blank opener); at `1.38×` zoom in Shot 2, the typed handle and button remain cleanly inside frame.
- **Exact Nav Axis & Clean Loop:** All 5 Shot-4 nav rows share an exact left axis; interactive scrubber hides automatically in headless mode (`0` console errors); outro resolves smoothly into `0.00s`.
- **Safe Customization Discipline:** Customize via `--config app-config.json` before rewriting HTML; keep `>= 12px` spacing around buttons; always inspect `--qa-sheet` (~3s) before full MP4 export.

---

## 3. One-Command QA & Deterministic Render

```bash
# 0. Preflight check (browser + FFmpeg)
node scripts/render_video.mjs --check-env

# 1. Generate 6-frame 9:16 visual QA contact sheet (~3s)
node scripts/render_video.mjs references/starter-template.html --qa-sheet out/qa_vertical_velocity.png

# 2. Customize via JSON and render native 1080x1920 MP4 (silent visual master by default)
node scripts/render_video.mjs references/starter-template.html --config app-config.json --out out/vertical_9x16.mp4
```

*(Python fallback: replace `node scripts/render_video.mjs` with `python3 scripts/render_video.py`; note `--flicker-audit` is Node-only.)*

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/shot-grammar.md`](references/shot-grammar.md) | Full 6-shot `128 BPM` choreography specs, 8s/12s cuts, 3 studio palettes, and optional SFX cue sheet |
| [`references/design-tokens.json`](references/design-tokens.json) | Machine-readable color, radius, shadow, and motion tokens |
| [`references/starter-template.html`](references/starter-template.html) | Complete standalone offline `9:16` HTML composition |
| [`scripts/render_video.mjs`](scripts/render_video.mjs) / [`scripts/render_video.py`](scripts/render_video.py) | Deterministic local MP4 & QA contact-sheet renderers |
