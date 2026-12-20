# 100-Point Web Taste, Anti-AI-Slop & Mobile Overflow Audit Rubric

Every item scores **`1` (Pass)** or **`0` (Fail)**. No half points. Sum all 10 dimensions (`10 × 10 = 100`).

---

## D1. Visual Restraint & Anti-AI-Slop Signals (10 pts)
- **D1.1** Zero generic purple/indigo-to-cyan gradient cards, gradient borders, or rainbow gradient text headlines.
- **D1.2** Zero floating decorative blurred "neon blob" background orbs that serve no focal or brand purpose.
- **D1.3** Maximum `1` eyebrow/kicker badge above the Hero H1 (strip stacked multi-pill clutter like `NEW • AI POWERED • v2.0 • FREE`).
- **D1.4** Zero raw emoji icons (`🚀`, `✨`, `🔥`, `💡`) used as feature card headers or navigation icons.
- **D1.5** Card grid avoids monotonous "3 identical centered icon-in-a-circle + bold title + 2-line fluff" boilerplate; visual structure reflects actual product artifacts.
- **D1.6** Maximum `2` saturated accent hues across the entire viewport (rest stays disciplined neutral canvas/surface/ink).
- **D1.7** Zero fake pulsing green dots next to static marketing slogans (reserve live dots strictly for real live telemetry/status).
- **D1.8** Zero unmotivated heavy `box-shadow` glow halos around buttons or cards on dark mode (use crisp 1px borders + surface step).
- **D1.9** Zero repeating identical placeholder avatars/logos or generic abstract stock waves unrelated to the product domain.
- **D1.10** Footer and nav contain only real functional destinations (no dead `#` links or inflated 40-link SEO link farms).

## D2. Color Hierarchy & WCAG 2.1 Contrast (10 pts)
- **D2.1** Primary body text vs background contrast `>= 7.0:1` (or at minimum `>= 4.5:1` AA).
- **D2.2** Secondary & muted text (`caption`, `metadata`, `timestamps`) vs surface contrast `>= 4.5:1` (ban unreadable gray-on-gray).
- **D2.3** Primary CTA label vs CTA fill contrast `>= 4.5:1` in default, hover, and focus states.
- **D2.4** Form input borders, checkboxes, and focus outlines achieve `>= 3.0:1` contrast against adjacent background.
- **D2.5** Clear 3-level surface separation: Canvas -> Card Surface -> Elevated Popover/Hover (never flat indistinguishable gray slabs).
- **D2.6** All colors resolve to unified `:root` design tokens (zero scattered one-off magic hex codes).
- **D2.7** Dark mode avoids pure `#000000` with `#FFFFFF` harsh halation on long reading panes (or consciously pairs with crisp surface steps `#07080B` / `#F4F6FA`).
- **D2.8** Status semantics (`ok`, `warn`, `error`) are distinct and never rely on color alone (paired with label or clear icon).
- **D2.9** Text overlaid on photos, gradients, or 3D canvases has an explicit scrim or solid high-contrast surface ensuring `>= 4.5:1` at worst-case pixel.
- **D2.10** Focus-visible ring (`:focus-visible`) is never removed (`outline: none` without replacement is an automatic fail).

## D3. Typography Scale, Tracking & Line Measure (10 pts)
- **D3.1** Exactly `1` semantic `<h1>` per page with unmistakable hierarchy (`H1 / Body >= 2.2×` on desktop).
- **D3.2** Display headings use tight negative tracking (`-0.02em` to `-0.04em`) and compact leading (`1.04–1.18`).
- **D3.3** Body copy uses readable `14px–17px` size and `1.50–1.68` unitless line-height.
- **D3.4** Long-form paragraphs constrain line measure to `45ch–72ch` (never spanning full `1400px` screen width).
- **D3.5** Font families capped at `<= 2` editorial/UI faces plus `1` monospace face for data/code.
- **D3.6** Uppercase kickers/labels apply explicit positive tracking (`>= 0.06em`) and restrained size (`10.5px–12px`).
- **D3.7** All numeric KPIs, timers, counters, and pricing tables enforce `font-variant-numeric: tabular-nums`.
- **D3.8** Fonts declare `font-display: swap` and provide geometry-matched system fallbacks (zero invisible FOIT flash).
- **D3.9** Zero awkward single-word orphans on centered display headlines (use `text-wrap: balance` on headings).
- **D3.10** Bilingual / CJK layouts maintain balanced line-height (`>= 1.55`) and never clip mixed Latin/CJK glyphs.

## D4. Above-the-Fold Focal Anchor & Ratio (10 pts)
- **D4.1** Single unmistakable focal anchor (live 3D canvas, product UI artifact, or crisp editorial specimen) visible above the fold at `1440×900`.
- **D4.2** Top navigation height stays `<= 80px` (`<= 9%` of desktop viewport height).
- **D4.3** Core value proposition (`H1` + 1–2 line lead) + primary CTA fit cleanly inside `1440×900` without scrolling.
- **D4.4** Mobile `390×844` displays navigation, `H1`, lead summary, and primary CTA above the fold.
- **D4.5** Negative breathing space occupies `>= 20%` of the hero frame (not crammed edge-to-edge with widgets).
- **D4.6** Maximum `1` visually dominant primary CTA fill above the fold; secondary action is visibly subordinate.
- **D4.7** Zero blocking newsletter popups, cookie walls covering >25% height, or fullscreen splash preloaders on initial paint.
- **D4.8** Hero visual media has explicit dimensions / `aspect-ratio` preventing initial layout jump (`CLS <= 0.05`).
- **D4.9** Sub-controls or telemetry overlays never obscure the hero headline or primary CTA.
- **D4.10** Immediate scannability: a first-time visitor understands *what it is* and *what to click* within 3 seconds.

## D5. Layout Rhythm, Alignment & Whitespace (10 pts)
- **D5.1** Every spacing gap, padding, and margin snaps to a consistent `4px` or `8px` base unit ladder.
- **D5.2** Outer containers share one consistent `max-width` and horizontal alignment axis down the entire page.
- **D5.3** Section vertical padding (`64px–128px` desktop) is consistently larger than internal card gaps (`12px–24px`), enforcing Gestalt proximity.
- **D5.4** Concentric border radii obeyed (`r_inner <= max(0, r_outer - padding)`).
- **D5.5** Grid tracks use `minmax(0, 1fr)` so long code blocks or URLs cannot blow out sibling column widths.
- **D5.6** Multi-card rows align baselines and footers cleanly (`display: flex; flex-direction: column; flex: 1` on body).
- **D5.7** Asymmetric / split layouts intentionally balance visual mass rather than leaving dead empty vertical voids.
- **D5.8** Sticky headers and sidebars respect `scroll-margin-top` so anchor links never hide headings underneath fixed navs.
- **D5.9** Horizontal dividers and borders are sparse (`1px` subtle hairlines), avoiding heavy "boxed-in-boxes" nesting > 2 levels deep.
- **D5.10** Page ending (footer / closing CTA) resolves cleanly without abrupt orphaned half-filled grid rows.

## D6. Mobile `390×844` Overflow, Sub-Cards & Tables (10 pts)
- **D6.1** Zero horizontal document overflow: `document.documentElement.scrollWidth <= window.innerWidth` at `390px` and `375px`.
- **D6.2** Every `<table>` either wraps in a clean `overflow-x: auto` container with visible scroll cue OR transforms into stacked mobile cards — zero truncated columns.
- **D6.3** Every nested sub-card, chip row, and button bar wraps cleanly (`flex-wrap: wrap` or single-column grid) with zero clipped right-edge text.
- **D6.4** Long monospace URLs, CLI commands, and slugs apply `overflow-wrap: anywhere` or scrollable `<pre>` blocks without pushing parent width past `390px`.
- **D6.5** All mobile touch targets (primary buttons, nav triggers, filter chips, close icons) meet `>= 40px × 40px` ideal hit area (and strictly `>= 30px` even on dense secondary HUD controls) with **zero overlapping bounding boxes**.
- **D6.6** Multi-column desktop studio/control workspaces stack vertically below `900px` with stage visible first and controls unobstructed below.
- **D6.7** Mobile typography scales cleanly (`H1 >= 28px`, body `>= 14px`, inputs `>= 16px` to prevent iOS auto-zoom on focus).
- **D6.8** Sticky/fixed mobile bars use `100dvh` / `env(safe-area-inset-bottom)` and never cover active interactive buttons.
- **D6.9** Zero `overflow: hidden` silently chopping off multi-line headings, badges, or price digits inside narrow mobile cards.
- **D6.10** Touch scrolling stays native and jitter-free (no desktop smooth-scroll hijackers initialized on coarse touch pointers).

## D7. Interactive States & Real Feedback (10 pts)
- **D7.1** Every clickable element has distinct `:hover`, `:active` (pressed), and `:focus-visible` states.
- **D7.2** Every visible button, tab, filter, toggle, and link executes a real functional handler (zero fake mock buttons).
- **D7.3** Copy-to-clipboard buttons provide immediate inline visual confirmation (`Copied ✓` or toast) within `100ms`.
- **D7.4** Async or heavy actions (export, render, upload, submit) show explicit in-progress/disabled state and clear error recovery.
- **D7.5** Forms validate clearly inline next to the offending field (never silent failure or bare `alert()`).
- **D7.6** Modals, drawers, and dropdowns close via `Escape`, backdrop click, and visible close button, returning focus sensibly.
- **D7.7** Active navigation route and active filter/tab states are visually unmistakable.
- **D7.8** Interactive canvases / 3D stages indicate interactivity cleanly (appropriate `grab`/`pointer` cursor or subtle affordance hint) without blocking page scroll unintentionally.
- **D7.9** Keyboard-only traversal (`Tab`, `Shift+Tab`, `Enter`, `Space`) reaches all primary actions in logical DOM order.
- **D7.10** Zero console errors, unhandled promise rejections, or 404 resource errors during full interactive walkthrough.

## D8. Motion Discipline & 60fps Frame Pacing (10 pts)
- **D8.1** Micro-interactions complete briskly (`120ms–220ms`) with decelerating curves (`ease-out` / `cubic-bezier(0.16, 1, 0.3, 1)`).
- **D8.2** Animations exclusively target GPU-composited properties (`transform`, `opacity`) — never layout properties in `rAF`.
- **D8.3** WebGL / Canvas loops clamp DPR `<= 2` and hard-stop (`cancelAnimationFrame`) on `document.hidden`.
- **D8.4** `@media (prefers-reduced-motion: reduce)` suppresses continuous parallax, kinetic loops, and large translations.
- **D8.5** Zero simultaneous competing animations fighting for eye attention (max 1 focal kinetic zone per screen).
- **D8.6** Scroll reveals trigger once cleanly without hiding content permanently if JS loads late or user jumps mid-page.
- **D8.7** Smooth scrolling / pointer physics use framerate-independent damping (`dt`-normalized).
- **D8.8** Zero heavy `backdrop-filter: blur(...)` on rapidly scrolling mobile grids.
- **D8.9** Page load avoids artificial preloader curtains delaying content visibility (`LCP <= 2.5s`).
- **D8.10** Zero visual flicker or height collapse during SPA transitions or client hydration.

## D9. Media, Icon & Surface Craft (10 pts)
- **D9.1** All imagery is crisp at `2x` DPR with explicit `width`/`height` attributes and `object-fit` framing (zero stretched aspect ratios).
- **D9.2** Icons share a single stroke weight (`1.5px` or `2px`), consistent bounding box, and optical alignment with adjacent labels.
- **D9.3** Transparent assets have clean alpha edges with zero jagged white/dark matte fringes.
- **D9.4** Code snippets and terminal previews feature real syntax structure, monospace alignment, and clean padding.
- **D9.5** 3D renders / WebGL scenes use balanced lighting (not blown-out highlights or crushed muddy shadows), fit the page palette, and pass a **180° Rear Elevation Verification** (unseen rear angle confirms solid 360° geometry with zero hollow back walls or single-sided cardboard facades).
- **D9.6** Thumbnails and preview cards display meaningful peak visual frames (never blank black/white frame 0).
- **D9.7** Borders, hairlines, and dividers remain razor-sharp (`1px`, never blurry fractional pixels).
- **D9.8** Below-the-fold images use `loading="lazy"` and `decoding="async"`.
- **D9.9** Favicons, page `<title>`, and OG metadata match the brand cleanly.
- **D9.10** Zero third-party watermarks, broken `<img>` icons, or external CDN failures offline.

## D10. Copy Clarity & Signal-to-Noise Ratio (10 pts)
- **D10.1** Headlines state a concrete product capability or outcome (ban empty buzzwords: *"Unleash Next-Gen AI Synergy"*).
- **D10.2** Subheadlines stay `<= 2` lines (`<= 28` English words / `<= 48` Chinese characters).
- **D10.3** CTA labels use specific action verbs (*"Download 1024px PNG"*, *"Copy Shader"*) rather than vague *"Learn More"* / *"Submit"*.
- **D10.4** Every metric or claim is truthful and verifiable (zero fabricated fake testimonials or placeholder `Lorem ipsum`).
- **D10.5** Technical specs (resolution, fps, license, file size) use clean structured tags instead of dense walls of prose.
- **D10.6** Microcopy tone stays consistent across headings, tooltips, empty states, and modals.
- **D10.7** Zero redundant labels repeating identical wording in kicker + title + card description.
- **D10.8** Error/empty states tell the user *what happened* and *exact next step to recover*.
- **D10.9** Bilingual copy reads naturally in each language (no awkward literal machine-translation phrasing).
- **D10.10** Zero third-party competitor names, stray debug strings, or leaked local file paths anywhere in DOM text.

---

## Automated Playwright Overflow, Clipping & Contrast Audit Snippet

Run inside Playwright at **`390×844`** and **`1440×900`** to populate `D2` and `D6` deterministically:

```js
(() => {
  const vw = window.innerWidth;
  const docOverflowPx = Math.max(0, document.documentElement.scrollWidth - vw);
  const overflowing = [];
  const clippedText = [];

  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.opacity === "0") continue;

    // 1. Elements jutting outside the mobile viewport without a scrollable ancestor
    if (r.right > vw + 2) {
      let p = el.parentElement;
      let insideScroller = false;
      while (p && p !== document.body) {
        const pcs = getComputedStyle(p);
        if ((pcs.overflowX === "auto" || pcs.overflowX === "scroll") && p.scrollWidth > p.clientWidth) {
          insideScroller = true;
          break;
        }
        p = p.parentElement;
      }
      if (!insideScroller && overflowing.length < 20) {
        overflowing.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className || "").slice(0, 60),
          rightPx: Math.round(r.right),
          overflowPx: Math.round(r.right - vw),
          text: (el.textContent || "").trim().slice(0, 40),
        });
      }
    }

    // 2. Sub-cards / cells silently clipping text horizontally via overflow:hidden without ellipsis
    if (cs.overflowX === "hidden" && cs.textOverflow !== "ellipsis" && el.scrollWidth > el.clientWidth + 4) {
      if (clippedText.length < 20 && el.children.length === 0 && (el.textContent || "").trim().length > 2) {
        clippedText.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className || "").slice(0, 60),
          clientW: el.clientWidth,
          scrollW: el.scrollWidth,
          text: (el.textContent || "").trim().slice(0, 40),
        });
      }
    }
  }

  return {
    viewportWidth: vw,
    docOverflowPx,
    overflowingCount: overflowing.length,
    overflowing,
    clippedTextCount: clippedText.length,
    clippedText,
  };
})();
```

---

## Mandatory Report & P0 / P1 / P2 Line-Level Fix Output Format

Format every audit report identically so engineers and agents can patch mechanically:

```markdown
## Web Taste 100 Audit — <Page / Component Name>

**Total Score:** `74 / 100` (Verdict: Template Smell Detected)
**Viewports Tested:** `1440×900` Desktop | `390×844` Mobile (+ `180° Rear Audit` for 3D scenes)

| Dimension | Score | Failing IDs |
|---|---|---|
| D1. Anti-AI-Slop Restraint | 6/10 | D1.1, D1.3, D1.5, D1.8 |
| D2. Color & Contrast | 7/10 | D2.2, D2.4, D2.7 |
| ... | ... | ... |
| D10. Copy & Signal Ratio | 8/10 | D10.3, D10.9 |

### P0 — Release Blockers (Fix Immediately)
1. **[D6.2] Mobile data table overflows viewport (`462px > 390px`)**
   - **Location:** `src/styles.css:218` (`.data-table`)
   - **Observed:** Fixed `min-width: 440px` without scroll wrapper forces horizontal page scroll at `390px`.
   - **Exact Fix:** Wrap `<table>` in `.table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; max-width: 100%; }` or stack rows into `<dl>` cards below `640px`.

2. **[D2.2] Muted helper copy fails WCAG AA (`2.9:1 < 4.5:1`)**
   - **Location:** `src/styles.css:44` (`--ink-muted: #525866` on `#14161D`)
   - **Exact Fix:** Raise `--ink-muted` to `#8C96AA` (`5.9:1` on `#14161D`).

### P1 — High-Impact Craft & Anti-Slop Fixes
3. **[D1.1] Generic cyan-to-purple gradient card border & heading fill**
   - **Location:** `src/components/FeatureGrid.tsx:52`
   - **Exact Fix:** Replace gradient border/text with flat `--bg-surface` (`#0F1117`) and `1px solid rgba(255,255,255,0.10)`.

### P2 — Micro-Polish
4. **[D3.7] KPI metrics jitter during count-up**
   - **Location:** `src/styles.css:309` (`.metric-value`)
   - **Exact Fix:** Add `font-variant-numeric: tabular-nums;`.
```
