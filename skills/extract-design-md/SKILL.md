---
name: extract-design-md
description: "Analyze any reference URL, local HTML/CSS codebase, or screenshot and extract a strict reusable DESIGN.md containing exact hex tokens, WCAG 2.1 contrast ratios, font families, type scale, radii, borders, shadows, spacing rhythm, above-the-fold ratio, and motion curve tokens. Use before building multi-page sites or cloning a visual system cleanly; not for editing backend logic."
license: MIT
metadata:
  author: Motion3D
  version: "2.1.0"
  pillar: assets-tools
  category: agent-skills-other
  difficulty: beginner
  tier: free
  page_url: "https://motion3d.dev/assets/agent-skills/"
  tags:
    - design-system
    - design-tokens
    - design-md
    - typography
    - wcag-contrast
    - ui-architecture
---

# Extract DESIGN.md — Strict Visual Token Specification

> **Outcome:** Convert any live URL, local HTML/CSS repo, or static UI screenshot into a machine-enforceable **`DESIGN.md`** (with ready-to-paste `:root` CSS tokens and algebraic WCAG 2.1 contrast verification) before authoring components—preventing token drift across multi-turn sessions.
> **Out of Scope:** Backend architecture, vague mood-board prose without numeric tokens, or unverified subjective styling.

---

## 1. Input Modes & Measurement Precision

| Input Mode | Primary Signal Source | Precision | Mandatory Viewport Check |
|---|---|---|---|
| **Mode A · Live URL / Local Server** | Headless `getComputedStyle()` DOM sweep via [`references/token-extraction-rules.md`](references/token-extraction-rules.md) | **Exact (100%)** | Measure at `1440×900` AND `390×844` |
| **Mode B · Local HTML/CSS/Tailwind Repo** | `:root`, `@theme`, `@font-face`, radii, shadows, transitions | **Exact (100%)** | Cross-check computed overrides on `body`, `h1`–`h4`, `.btn`, `.card` |
| **Mode C · Screenshot / Static Image** | Pixel-cluster sampling across `>= 7` regions + fold ratios | **Calibrated Estimate** | Mark sampled values `(sampled)` & verify WCAG algebraically |

---

## 2. Five Non-Negotiable Extraction Rules

1. **Zero Vague Prose:** Every color, size, radius, shadow, spacing step, and easing curve MUST be backed by an exact numeric token (`#RRGGBB`, `px`/`rem`, `ratio`, `cubic-bezier(...)`, `ms`).
2. **Color & WCAG 2.1 Math:** Normalize all colors (`rgb`/`oklch`/`hsl`) to uppercase `#RRGGBB` + semantic roles (`--bg-canvas`, `--bg-surface`, `--bg-elevated`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--border-subtle`, `--accent-primary`). Compute `(L1 + 0.05) / (L2 + 0.05)` for every text × surface pair: body text **MUST be `>= 4.5:1`**, display headings & UI borders **`>= 3.0:1`**—flag failing pairs with compliant hex fixes.
3. **Typography & Measure:** Record font stacks (`font-display: swap`), desktop + mobile sizes (`clamp(...)`), weights, unitless line-heights, tracking (`em`), `H1 / Body` scale ratio, readable measure (`56ch–68ch`), and `tabular-nums` on numeric data.
4. **Geometry, Elevation & Above-the-Fold Ratios:** Extract spacing GCD (`4px` or `8px`), concentric radii (`inner = max(0, outer - padding)`), dark-mode hairline borders vs light-mode layered shadows, nav height ratio (`6%–9%`), negative space (`>= 30%`), and confirm H1 + primary CTA fit above `y = 900px` desktop and `y = 844px` mobile.
5. **Motion & Anti-Drift Lock:** Capture micro (`120–180ms`), drawer (`240–360ms`), and hero (`500–800ms`) curves, `prefers-reduced-motion: reduce` fallback, and explicit forbidden-drift rules (max `2` accent hues, zero unapproved gradients or magic hex overrides).

---

## 3. Fast Extraction Command & Downstream Enforcement

```bash
# Quick local-repo token sweep (Mode B) before normalizing into ./DESIGN.md
grep -rnE "(:root|@theme|@font-face|border-radius|box-shadow|cubic-bezier)" ./src ./styles
```

*(For Mode A live URLs, execute the zero-dependency `getComputedStyle()` extraction snippet in [`references/token-extraction-rules.md`](references/token-extraction-rules.md) inside Playwright or DevTools at both `1440×900` and `390×844`.)*

- Emit `./DESIGN.md` matching [`references/design-md-template.md`](references/design-md-template.md) with a 1:1 `:root { ... }` CSS variables block.
- Enforce zero hardcoded hex codes or off-scale spacing in downstream edits, and pair with [`../web-taste-100-audit/SKILL.md`](../web-taste-100-audit/SKILL.md) at `1440×900` and `390×844` before shipping.

### Mandatory Output Gate
- [ ] Every color token has an uppercase `#RRGGBB` value, semantic role, and computed WCAG 2.1 contrast ratio (`>= 4.5:1` body, `>= 3.0:1` display/UI).
- [ ] Typography table specifies desktop + mobile sizes, weights, unitless line-heights, letter-spacing, and `font-display: swap` across all 6+ text tiers.
- [ ] Spacing ladder declares a consistent base unit (`4px` or `8px`), container max-width, and concentric border radii.
- [ ] Above-the-fold measurements cover both `1440×900` desktop and `390×844` mobile with primary H1 + CTA visible.
- [ ] Motion section defines exact durations, easing curves, `prefers-reduced-motion` fallback, and forbidden-drift rules.
- [ ] Ready-to-paste `:root { ... }` block matches every token table row 1:1.

---

## 4. Deep References (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/design-md-template.md`](references/design-md-template.md) | Canonical `DESIGN.md` drop-in structure with complete token tables and `:root` export block |
| [`references/token-extraction-rules.md`](references/token-extraction-rules.md) | Executable Playwright/DevTools DOM extraction snippet, WCAG 2.1 luminance math, and screenshot sampling rules |
