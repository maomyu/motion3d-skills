---
name: code-diff-devtool-launch
description: "Direct a 20s 16:9 architectural developer-tool launch film with a floating matte-dark terminal, live syntax code-diff morph, animated proof cards, and CLI install endplate. Self-contained offline starter + deterministic 1920x1080 MP4 renderer. Use when promoting dev tools, CLIs, or open-source releases; not for mobile consumer app demos."
license: MIT
metadata:
  author: Motion3D
  version: "2.1.0"
  pillar: video-skills
  skill_group: commercial
  category: ui-demo
  difficulty: intermediate
  tier: free
  aspect_ratio: "16:9"
  resolution: "1920x1080"
  default_duration_s: 20
  render_protocol: window.__KINO_RENDER__
  tags:
    - devtool
    - code-diff
    - terminal-ui
    - cli-launch
    - metric-cards
    - html-to-mp4
---

# Code Diff Devtool Launch

> **Outcome:** Direct and locally render a deterministic **16:9 · `1920×1080` · 20s** developer-tool launch film on a warm architectural chalk canvas (`#F2F1EB`) with a floating matte-charcoal terminal monolith → unified code-diff morph → plain-English engineering thesis → 3 anchored white proof cards → one-line CLI install lockup.
> **Out of Scope:** Multi-device consumer mobile app showcases, dark conversational AI workspace walkthroughs, or live-action camera editing.

---

## 1. Brief & Parameter Contract (`--config brand.json`)

Customize all copy, diff lines, metrics, and palette presets via JSON before editing HTML:

| Field | Required | Default Example | Constraint |
|---|---|---|---|
| `brandName` | Yes | `PATCHFLOW` | Tracked uppercase endplate wordmark |
| `palette` | Optional | `terracotta-chalk` | `terracotta-chalk` · `cobalt-vellum` · `amber-graphite` (or `paletteOverrides`) |
| `repoPath` / `prTitle` | Optional | `patchflow / core` | Terminal breadcrumb & expanded workbench header |
| `initialPrompt` / `repoTag` | Yes | `review PR #318 for the zero-copy parser refactor` | Opening command prompt & context pill |
| `diffFile` / `diffLines[]` | Optional | 12-line unified diff array | 1 focused architectural hunk; `<= 64` chars per line |
| `statementEyebrow` / `statementBody` | Yes | `— WHAT CHANGED` + concise payoff | `<= 18` English words (or `<= 34` CJK chars) |
| `consoleCmd` | Optional | `patchflow notes pr/318` | Shot 4 mid-film CLI trace |
| `card1Title` / `card2Title` / `card2Total` | Optional | Streaming bars + tabular counter (`50000`) | Proof Cards 01 & 02 |
| `card3Title` / `card3Hero` / `card3Compare` / `card3Delta` | Optional | `0.8` / `GB ← 2.1 GB` / `-62% HEAP` | Proof Card 03 benchmark delta |
| `installCmd` | Yes | `npx patchflow init` | Final closing CLI command |

---

## 2. Hard Visual & Render Guardrails

- **Frame-0 Poster Guarantee:** At `t = 0.00s`, the warm canvas and dark command pill are centered with pre-filled text and a visible cursor—never a blank opener.
- **Zero Neon Clutter:** Keep studio chalk + matte charcoal hierarchy clean; enforce `>= 19px` monospace diff legibility, `tabular-nums` counters, and locked proof-card center coordinates (zero drift across Cards 01–03).
- **Safe Customization Discipline:** Prefer `--config brand.json` overrides; if adding DOM elements, keep `>= 12px` spacing from primary elements and never stamp debug labels over corners. Always inspect `--qa-sheet` before full MP4 export.
- **100% Offline MIT Stack:** Zero external fonts or CDNs; outputs silent visual masters by default for clean post-mix audio.

---

## 3. One-Command QA & Deterministic Render

```bash
# 0. Preflight check (verifies browser + FFmpeg)
node scripts/render_video.mjs --check-env

# 1. Fast 3x2 visual QA contact sheet (~3s)
node scripts/render_video.mjs references/starter-template.html --qa-sheet out/qa_code_diff.png

# 2. Customize via JSON and render deterministic 1920x1080 MP4
node scripts/render_video.mjs references/starter-template.html --config brand.json --out out/launch_16x9.mp4
```

*(Python fallback: swap `node scripts/render_video.mjs` with `python3 scripts/render_video.py`; note `--flicker-audit` is Node-only. Inspect `out/qa_code_diff.png` for zero text clipping, border-radius jitter, or console errors before delivery.)*

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/shot-grammar.md`](references/shot-grammar.md) | Full 7-shot 20s timeline (`116 BPM`), 14s/20s/28s assembly cuts, 3 color presets, typography rules, and optional SFX cue sheet |
| [`references/design-tokens.json`](references/design-tokens.json) | Machine-readable color, spacing, shadow, and motion tokens |
| [`references/starter-template.html`](references/starter-template.html) | Complete standalone offline HTML composition (open in browser to scrub live) |
| [`scripts/render_video.mjs`](scripts/render_video.mjs) / [`scripts/render_video.py`](scripts/render_video.py) | Deterministic local MP4 & QA contact-sheet renderers |
