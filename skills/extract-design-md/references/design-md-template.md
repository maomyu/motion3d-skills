# DESIGN.md — Canonical Visual System Specification Template

> Copy this template when generating a project's `DESIGN.md`. Replace every bracketed placeholder with measured ground-truth values. Delete no tables; mark genuinely unused tiers `N/A (intentionally omitted)` rather than leaving blanks.

---

## 1. Visual Identity & Core Thesis

- **System Name:** `[e.g., VERDANT Editorial Dark / KESTREL Industrial Light]`
- **Source Analyzed:** `[Reference URL / Local Repo Path / Screenshot Filename]`
- **Extraction Mode:** `[Computed DOM (Exact) | Codebase Tokens (Exact) | Screenshot Sampled (Calibrated)]`
- **Aesthetic Polarity:** `[Dark-First | Light-First | Dual Theme]`
- **Design Thesis (1 sentence):** `[e.g., High-contrast obsidian canvas with crisp 1px structural hairlines, tabular monospace telemetry, and a single electric accent reserved exclusively for primary actions.]`
- **Maximum Accent Hues Allowed:** `1` primary + `1` optional secondary (never > 2 saturated accents per viewport).

---

## 2. Color Palette & WCAG 2.1 Contrast Matrix

### 2.1 Semantic Color Tokens

| Token | Hex / Value | Usage Role | Max Viewport Coverage |
|---|---|---|---|
| `--bg-canvas` | `#07080B` | Primary page background | 65%–80% |
| `--bg-surface` | `#0F1117` | Cards, panels, control drawers | 15%–25% |
| `--bg-elevated` | `#161923` | Popovers, active pills, hover surfaces | 5%–10% |
| `--ink-primary` | `#F4F6FA` | Headlines, body copy, high-priority labels | Text |
| `--ink-secondary` | `#A9B2C3` | Subtitles, secondary descriptions | Text |
| `--ink-muted` | `#7E889C` | Metadata, timestamps, axis ticks (`>= 4.5:1` on canvas) | Text |
| `--border-subtle` | `rgba(255, 255, 255, 0.09)` | Card hairlines, table dividers | Structural |
| `--border-strong` | `rgba(255, 255, 255, 0.18)` | Hover outlines, focused inputs | Interactive |
| `--accent-primary` | `#D8F86B` | Primary CTA fill, active focus highlight | <= 8% |
| `--accent-fg` | `#07080B` | Foreground text/icon on `--accent-primary` | Text on CTA |
| `--accent-secondary` | `#38BDF8` | Telemetry indicator, secondary link highlight | <= 5% |
| `--status-ok` | `#22C55E` | Valid / live / online indicator | Status |
| `--status-warn` | `#F59E0B` | Caution / pending state | Status |
| `--status-err` | `#EF4444` | Error / destructive state | Status |

### 2.2 Verified Contrast Pairs (WCAG 2.1)

| Foreground Token | Background Token | Ratio | Threshold | Status |
|---|---|---|---|---|
| `--ink-primary` (`#F4F6FA`) | `--bg-canvas` (`#07080B`) | `18.1:1` | `>= 4.5:1` | PASS (AAA) |
| `--ink-primary` (`#F4F6FA`) | `--bg-surface` (`#0F1117`) | `16.4:1` | `>= 4.5:1` | PASS (AAA) |
| `--ink-secondary` (`#A9B2C3`) | `--bg-surface` (`#0F1117`) | `8.5:1` | `>= 4.5:1` | PASS (AAA) |
| `--ink-muted` (`#7E889C`) | `--bg-canvas` (`#07080B`) | `5.6:1` | `>= 4.5:1` | PASS (AA) |
| `--accent-fg` (`#07080B`) | `--accent-primary` (`#D8F86B`) | `17.3:1` | `>= 4.5:1` | PASS (AAA) |
| `--border-strong` | `--bg-surface` | `>= 3.0:1` (focus ring `#D8F86B`) | `>= 3.0:1` | PASS (AA UI) |

---

## 3. Typography & Type Scale

- **Display / Heading Family:** `[e.g., "Space Grotesk", -apple-system, BlinkMacSystemFont, sans-serif]`
- **Body / UI Family:** `[e.g., "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif]`
- **Monospace / Telemetry Family:** `[e.g., "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace]`
- **Loading Strategy:** `font-display: swap;` with preloaded primary `.woff2` or system stack (zero render-blocking CSS).
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums;` on all KPI numbers, timers, tables, and counters.

| Tier | Desktop Size | Mobile Size (390px) | Weight | Line-Height | Letter-Spacing | Max Measure |
|---|---|---|---|---|---|---|
| `Display / Hero H1` | `clamp(40px, 5vw, 68px)` | `34px` | `600` | `1.06` | `-0.035em` | `16ch` |
| `Section H2` | `clamp(26px, 3vw, 38px)` | `24px` | `600` | `1.15` | `-0.025em` | `26ch` |
| `Card H3` | `18px` | `17px` | `600` | `1.30` | `-0.015em` | `32ch` |
| `Body Lead` | `16px` | `15px` | `400` | `1.60` | `0em` | `60ch` |
| `Body Default` | `14px` | `14px` | `400` | `1.58` | `0em` | `64ch` |
| `Caption / UI Label` | `12px` | `12px` | `500` | `1.40` | `0.01em` | `N/A` |
| `Kicker / Eyebrow` | `11px` | `11px` | `600` | `1.20` | `0.12em` (`uppercase`) | `N/A` |

- **Type Scale Ratio (`H1 / Body`):** `[e.g., 64 / 16 = 4.0×]`

---

## 4. Spacing Rhythm, Grid & Above-the-Fold Geometry

- **Base Grid Unit:** `4px` (major rhythm `8px`)
- **Spacing Scale:** `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`
- **Container Max Width:** `1280px` (`padding-inline: 32px` desktop / `16px` mobile)
- **Column Grid:** `12` columns, `24px` gutter desktop / `4` columns, `12px` gutter mobile
- **Section Vertical Cadence:** `96px–128px` desktop, `56px–72px` mobile

### Above-the-Fold Ratio Audit

| Metric | Desktop (`1440×900`) | Mobile (`390×844`) | Target Band |
|---|---|---|---|
| Top Navigation Height | `64px` (`7.1%` vh) | `56px` (`6.6%` vh) | `56px–80px` (`<= 9%`) |
| Hero Copy Block Area | `~32%` viewport | `~44%` viewport | `25%–48%` |
| Hero Focal Visual / 3D Canvas | `~38%` viewport | `~34%` viewport | `30%–55%` |
| Negative / Breathing Whitespace | `~30%` viewport | `~22%` viewport | `>= 20%` |
| Primary CTA Bottom Y | `<= 680px` | `<= 740px` | Strictly `< 100% vh` |

---

## 5. Surfaces, Radii, Borders & Elevation

- **Concentric Radius Rule:** `r_inner = max(0, r_outer - padding_inset)`
- **Radii Ladder:**
  - `--radius-xs`: `4px` (badges, micro chips)
  - `--radius-sm`: `8px` (buttons, inputs, segmented toggles)
  - `--radius-md`: `12px` (nested sub-cards, code blocks)
  - `--radius-lg`: `18px` (top-level cards, stage frames)
  - `--radius-pill`: `999px` (status pills, floating nav toggles)
- **Borders:** `1px solid var(--border-subtle)` default; `1px solid var(--border-strong)` hover/active. Never use `>= 3px` cartoon borders unless explicitly specifying a Neo-Brutalist system.
- **Elevation Shadows:**
  - `--shadow-sm`: `0 2px 8px rgba(0, 0, 0, 0.24)`
  - `--shadow-md`: `0 12px 32px rgba(0, 0, 0, 0.42)`
  - `--shadow-lg`: `0 24px 64px rgba(0, 0, 0, 0.58)`

---

## 6. Motion Curves & Reduced-Motion Contract

| Interaction Tier | Duration | Curve / Spring | Allowed Animated Properties |
|---|---|---|---|
| Micro hover / press | `140ms` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `transform`, `opacity`, `border-color`, `background-color` |
| Tab / Toggle / Pill | `220ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform`, `opacity` |
| Modal / Drawer reveal | `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform`, `opacity` |
| Hero / Scroll stagger | `600ms` (`60ms` step) | `cubic-bezier(0.16, 1, 0.3, 1)` | `transform: translate3d(...)`, `opacity` |
| 3D / Pointer damping | Continuous | `1 - Math.exp(-9 * dt)` | GPU uniforms / `Object3D` transforms only |

- **Forbidden Animations:** Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, or `box-shadow` inside `requestAnimationFrame`.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Collapse transition durations to `<= 0.01ms` and freeze continuous canvas/WebGL loops at a crisp hero keyframe.

---

## 7. Anti-Drift Rules (Mandatory Guardrails)

1. Zero unapproved gradients (especially generic cyan-purple diagonal washes on cards or headings).
2. Zero raw hex literals in component styles — bind exclusively to `:root` CSS variables below.
3. Zero horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `390px`, `768px`, and `1440px`.
4. Maximum 1 primary CTA fill per viewport section; secondary actions use ghost/outline or subtle dark surfaces.

---

## 8. Exported CSS Custom Properties (`:root`)

```css
:root {
  /* Colors */
  --bg-canvas: #07080b;
  --bg-surface: #0f1117;
  --bg-elevated: #161923;
  --ink-primary: #f4f6fa;
  --ink-secondary: #a9b2c3;
  --ink-muted: #7e889c;
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(255, 255, 255, 0.18);
  --accent-primary: #d8f86b;
  --accent-fg: #07080b;
  --accent-secondary: #38bdf8;
  --status-ok: #22c55e;
  --status-warn: #f59e0b;
  --status-err: #ef4444;

  /* Typography */
  --font-display: "Space Grotesk", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Radii & Motion */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-pill: 999px;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-snappy: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-micro: 140ms;
  --dur-ui: 220ms;
  --dur-panel: 320ms;
}
```
