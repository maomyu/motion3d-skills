---
name: web-taste-100-audit
description: "Audit any landing page, web app, or 3D interface against a quantified 100-point Anti-AI-Slop and Mobile Overflow rubric (10 dimensions x 10 verifiable items), including mandatory 390x844 touch-target >= 30px / zero-overlap checks and 180-degree rear-elevation 3D verification, emitting prioritized P0/P1/P2 line-level fixes. Use before shipping or polishing frontends; not for backend security pentests."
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
    - design-audit
    - anti-ai-slop
    - mobile-qa
    - accessibility
    - ui-craft
    - ux-review
---

# Web Taste 100 Audit

> **Outcome:** Replace vague *"make it cleaner"* feedback with an objective **100-point (`10 × 10`) engineering audit** that catches AI-template clichés, contrast failures, `390×844` mobile overflow/touch-target collisions, and hollow 3D facades—outputting deterministic **P0 / P1 / P2 line-level patch directives**.
> **Out of Scope:** Backend security pentests, SEO keyword planning, or subjective art-direction debates without measurable failures.

---

## 1. Grading Bands & Automatic P0 Ship Blockers

Score all 100 binary (`1` Pass / `0` Fail) items in [`references/100-point-audit-rubric.md`](references/100-point-audit-rubric.md):

| Score Band | Verdict | Required Action |
|---|---|---|
| `92 – 100` | **Flagship Ready** | Ship cleanly; address optional P2 polish |
| `80 – 91` | **Solid — Polish Needed** | Resolve all P0 + P1 items before launch |
| `65 – 79` | **Template Smell Detected** | Fix hierarchy, contrast, and mobile clipping first |
| `< 65` | **Fail (AI-Slop / Broken)** | Block release; run full P0/P1 refactor |

### Automatic P0 Blockers (Block Ship Regardless of Total Score)
1. **Mobile `390×844` Overflow or Touch Collision:** Horizontal scroll (`scrollWidth > innerWidth`), clipped sub-cards/tables, overlapping controls, or interactive touch targets `< 30px` (primary CTAs/nav targets must meet `>= 40px`).
2. **Contrast Failure:** Body copy or CTA labels below `4.5:1` WCAG 2.1 contrast (especially gray-on-gray muted text).
3. **Broken Function or Above-the-Fold Collapse:** Dead CTA/nav link, JS console error during real interaction, or primary headline/CTA pushed below `y = 900px` desktop / `y = 844px` mobile.
4. **3D Scene 180° Rear-Elevation Failure:** On any 3D web scene, capturing an unseen 180° rear angle exposes missing back walls, single-sided cardboard facades, floating plinths, or broken contact shadows.

---

## 2. Execution Protocol

1. **Test Both Viewports (+ Rear 3D Angle):** Inspect live DOM or source at **`1440×900`**, **`390×844`**, and (for 3D scenes) a **180° rear camera elevation**. Run the automated DOM overflow & clipping detector from [`references/100-point-audit-rubric.md`](references/100-point-audit-rubric.md) whenever a live page is reachable.
2. **Score All 10 Dimensions (`D1`–`D10`):**
   - `D1` Anti-AI-Slop Restraint · `D2` Color & WCAG Contrast · `D3` Typography & Measure · `D4` Above-the-Fold Anchor · `D5` Layout Rhythm & Alignment
   - `D6` Mobile `390px` Overflow, Touch Targets (`>= 30px`, zero overlap) & Tables · `D7` Real Interactive Feedback · `D8` 60fps Motion Discipline · `D9` Media, Surface Craft & 3D 180° Rear Integrity · `D10` Copy Signal-to-Noise
3. **Cite Concrete Proof Only:** Every deducted point MUST cite exact file + line (or DOM selector), measured value (`contrast 2.8:1`, `scrollWidth 438px > 390px`, `touch height 22px < 30px`), and criterion ID (`D1.2`, `D6.5`, `D9.5`).
4. **Patch & Re-Score:** Emit prioritized `P0 / P1 / P2` line-level fixes; when applying edits, re-verify `1440×900` and `390×844` and print the `Before → After` score delta.

---

## 3. Fast Live-DOM Verification Command & Output Contract

Run the zero-dependency overflow/clipping/touch-target audit snippet inside Playwright or Chrome DevTools at `1440×900` and `390×844`:

```bash
# Quick check via Playwright/Chromium against any local dev server
# Load references/100-point-audit-rubric.md snippet to capture scrollWidth, clipped text, and touch-target bounds
```

### Mandatory Audit Deliverable Structure
Every emitted audit MUST include:
1. **Scorecard Table:** All 10 dimensions (`D1`–`D10`) with integer scores (`0–10`), failing criterion IDs, and viewports tested (`1440×900`, `390×844`, plus `180° Rear Audit` for 3D scenes).
2. **Prioritized Line-Level Patch List (`P0 → P1 → P2`):** Each item specifies criterion ID, exact file:line or CSS selector, measured value, and exact drop-in fix.
3. **Post-Patch Re-Score:** When applying fixes directly, re-verify both viewports and report the exact `Before → After` score delta.

---

## 4. Deep Reference (Load On Demand)

| Reference File | Contents |
|---|---|
| [`references/100-point-audit-rubric.md`](references/100-point-audit-rubric.md) | Complete 100 binary criteria (`D1.1`–`D10.10`), automated Playwright overflow/clipping JS snippet, and canonical P0/P1/P2 report template |
