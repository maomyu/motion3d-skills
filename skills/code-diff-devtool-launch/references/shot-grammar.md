# Shot Grammar — Code Diff Devtool Launch (`code-diff-devtool-launch`)

This shot-grammar library defines **7 verb-driven architectural shots** built on the high-contrast tension between a warm studio chalk canvas and a sculpted matte-charcoal terminal monolith. Designed for CLIs, code review engines, CI/CD pipelines, and compiler releases (`1920×1080`, `16:9`).

---

## 1. `PROMPT-PILL` — Compact Command Pill Opener
- **Action Verb**: *Invoke* — show a real developer command or natural-language request from Frame 0.
- **Duration**: `2.0s – 2.8s` (default `0.00s – 2.25s`)
- **Framing**: Centered charcoal monolith occupying `51%` width (`980px`) × `17.8%` height (`192px`), surrounded by generous warm negative space and a long, soft ambient ground shadow.
- **Anatomy**: Top bar with 3 muted window dots + repository path (`patchflow / core`); rounded command slot containing monospace text, accent vertical cursor, context tag pill, and circular submit trigger on the right.
- **Motion Curve**: Frame 0 starts with ~45% pre-typed copy (zero dead blank opener), finishes typing at `24 chars/s`, then triggers the accent submit button pulse.

---

## 2. `WORKBENCH-MORPH` — Monolith Code-Diff Expansion
- **Action Verb**: *Inspect* — seamlessly expand the compact input pill into a full code-diff review workbench.
- **Duration**: `3.6s – 4.6s` (default `2.25s – 6.40s`)
- **Framing**: Expands smoothly from center to `75% × 67.5%` (`1440px × 730px`) over `0.60s` using `window_morph (0.68, 0, 0.18, 1)`.
- **Anatomy**:
  - Top bar updates to branch + diff count (`pr/318 · 36 files changed`).
  - Body renders a clean unified diff: removed (`-`) rows with soft rose tint + left bar; added (`+`) rows with soft emerald tint + left bar; right-aligned tabular line numbers.
  - Bottom status ticker rolls verified module counts and a zero-regression badge.
- **Guardrail**: Keep diffs to **10–12 high-signal lines** at `>= 19px` font size—never cram unreadable 100-line dumps into a frame.

---

## 3. `GALLERY-THESIS` — Clean Editorial Payoff Cut
- **Action Verb**: *Summarize* — step back from raw code to state the engineering payoff in plain language.
- **Duration**: `2.4s – 3.2s` (default `6.40s – 9.15s`)
- **Framing**: Charcoal monolith hard-cuts away to pure warm chalk canvas; centered copy block constrained to `64%` max measure (`1220px`).
- **Hierarchy**: Small tracked uppercase accent eyebrow (`— WHAT CHANGED`, `14px`, `0.18em` tracking) above 2 bold sans-serif headline lines (`56px`, weight `740`, line-height `1.22`).
- **Motion Curve**: Eyebrow and headline rise smoothly (`22px -> 0`), holding `>= 1.8s` of calm reading time.

---

## 4. `CONSOLE-TRACE` — Mid-Film CLI Verification
- **Action Verb**: *Reproduce* — prove that a single terminal command produces structured output.
- **Duration**: `2.2s – 3.0s` (default `9.15s – 11.75s`)
- **Framing**: Medium centered dark console (`1060px × 340px`), typing `> patchflow notes pr/318` followed by 2–3 restrained summary log lines and a clean status pill.

---

## 5. `PROOF-BARS` — Streaming Step-Bar Proof Card
- **Action Verb**: *Quantify Flow* — visualize throughput scaling with minimal geometric clarity.
- **Duration**: `1.6s – 2.2s` (default `11.75s – 13.50s`)
- **Framing**: Pure-white rounded floating card (`860px × 300px`) with subtle step tag (`ONE`), bold headline (`38px`), and 9 staggered rising step bars—first 8 in muted warm grey, final peak bar illuminated in primary accent.

---

## 6. `PROOF-PROGRESS` — Live Tabular Progress Card
- **Action Verb**: *Track* — convey real-time deterministic processing.
- **Duration**: `1.6s – 2.2s` (default `13.50s – 15.20s`)
- **Framing**: Identical card dimensions and anchor coordinates as `PROOF-BARS` (zero layout jump), displaying `TWO`, bold title, slim accent progress rail (`12% -> 94%`), and a jitter-free `tabular-nums` row counter below.

---

## 7. `PROOF-METRIC` & `CLI-LOCKUP` — Peak Benchmark + Install Close
- **Action Verb**: *Prove & Ship* — seal credibility with one unmistakable benchmark delta, then close on the install command.
- **Duration**: Metric card `1.8s – 2.2s` + CLI lockup `2.4s – 3.0s` (default `15.20s – 20.00s`)
- **Anatomy**:
  - Metric card features a `92px` bold hero numeral (`0.8`), muted baseline comparison (`GB ← 2.1 GB`), and compact delta badge (`-62%`).
  - Closing lockup returns to Shot 1's compact charcoal pill, typing `npx patchflow init`, lighting an accent checkmark circle, and anchoring the minimal brand mark + tracked uppercase wordmark centered beneath.

---

## Timeline Assembly Formulas

| Target Cut | Shot Sequence | Best Use Case |
|---|---|---|
| **14s Fast Cut** | `PROMPT-PILL(1.8s)` → `WORKBENCH-MORPH(3.2s)` → `GALLERY-THESIS(2.2s)` → `PROOF-BARS(1.6s)` → `PROOF-METRIC(1.8s)` → `CLI-LOCKUP(3.4s)` | Release-note X / social clips |
| **20s Standard *(Default)*** | `PROMPT-PILL(2.25s)` → `WORKBENCH-MORPH(4.15s)` → `GALLERY-THESIS(2.75s)` → `CONSOLE-TRACE(2.6s)` → `PROOF-BARS(1.75s)` → `PROOF-PROGRESS(1.7s)` → `PROOF-METRIC(2.0s)` → `CLI-LOCKUP(2.8s)` | Complete narrative arc (default starter) |
| **28s Deep Cut** | Extend `WORKBENCH-MORPH` with a 2-file tab switch and append a 4th proof card | Homepage hero & conference keynote |

---

## Visual Design System & Color Presets

| Preset | Studio Canvas | Terminal Surface | Proof Card | Primary Accent |
|---|---|---|---|---|
| `terracotta-chalk` *(default)* | `#F2F1EB` | `#181B17` | `#FCFCF9` | `#D45D3A` (Terracotta) |
| `cobalt-vellum` | `#EFF2F7` | `#111621` | `#FFFFFF` | `#2C68F6` (Cobalt) |
| `amber-graphite` | `#F4F0E8` | `#1C1A17` | `#FFFDF9` | `#D9841A` (Warm Amber) |

- **Typography:** System display sans (`'SF Pro Display', 'Inter', 'Helvetica Neue', system-ui, sans-serif`) + monospace (`'SF Mono', 'JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', monospace`) with `tabular-nums` on all counters and line numbers.
- **Architectural Depth:** `48px` drafting dots (`3.5%` opacity) + soft radial vignetting + dual ambient shadows with a `1px` inner highlight rim.

---

## Optional Audio & SFX Cue Sheet (`112–120 BPM`)

| Cue Time | Event | Sonic Texture |
|---|---|---|
| `0.00s – 1.70s` | Opening prompt typing | Crisp muted tactile mechanical keystrokes |
| `2.25s – 2.85s` | Workbench morph unfold | Tight low-end mechanical air-whoosh |
| `3.00s – 5.80s` | Diff line scan | Subtle precision pulse ticks aligned to active rows |
| `6.40s` | Gallery thesis hard cut | Half-beat music drop + dry wood rim click |
| `9.15s` | Mid console enter | Soft matte card thud |
| `11.75s / 13.50s / 15.20s` | 3 proof cards | Ascending three-note plucked triad |
| `17.20s / 18.35s` | CLI lockup + check seal | Matching keystrokes resolving into a clean harmonic chime |

---

## `diffLines[]` JSON Schema & Extended CLI Flags

- **`diffLines[]` entry schema (inside `--config brand.json`):** Each array item uses `{ "oldLn": number|null, "newLn": number|null, "type": "ctx"|"del"|"add", "code": string }` (keep `<= 64` characters per line and 10–12 lines per focused hunk).
- **Extended Renderer CLI Flags (`render_video.mjs` & `render_video.py`):**
  - `--stills-dir <dir> [--still-times 0,4.5,18.0]`: Export exact deterministic still PNG keyframes without requiring FFmpeg.
  - `--pass <beauty|clay|depth|normal>`: Override optical render pass (default `beauty`) when driving scenes implementing `window.__KINO_RENDER__.setPass()`.
