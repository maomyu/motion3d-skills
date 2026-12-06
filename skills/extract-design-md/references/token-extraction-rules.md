# Token Extraction Rules & Automated Measurement Scripts

Use these concrete procedures to extract deterministic ground-truth tokens from live pages, repositories, or static screenshots.

---

## 1. Executable Browser / Playwright Extraction Snippet

Run this snippet inside `page.evaluate(...)` (Playwright) or Chrome DevTools Console at **`1440×900`** and **`390×844`** to dump exact computed tokens:

```js
(() => {
  const toHex = (rgbStr) => {
    const m = String(rgbStr).match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
    if (!m) return rgbStr;
    const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])].map((n) =>
      Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")
    );
    const a = m[4] !== undefined ? Number(m[4]) : 1;
    return a < 0.995 ? `rgba(${Math.round(m[1])},${Math.round(m[2])},${Math.round(m[3])},${a.toFixed(2)})` : `#${r}${g}${b}`.toUpperCase();
  };

  const relLum = (hex) => {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return null;
    const [r, g, b] = [0, 2, 4].map((i) => {
      const c = parseInt(clean.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const contrast = (hexA, hexB) => {
    const la = relLum(hexA);
    const lb = relLum(hexB);
    if (la === null || lb === null) return null;
    const [hi, lo] = la > lb ? [la, lb] : [lb, la];
    return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
  };

  const countMap = () => new Map();
  const bump = (map, k) => { if (k) map.set(k, (map.get(k) || 0) + 1); };
  const topN = (map, n = 10) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

  const bgColors = countMap();
  const fgColors = countMap();
  const borderColors = countMap();
  const radii = countMap();
  const shadows = countMap();
  const spacings = countMap();
  const transitions = countMap();

  const els = Array.from(document.querySelectorAll("body *")).slice(0, 1500);
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.opacity === "0") continue;

    const bg = toHex(cs.backgroundColor);
    if (bg !== "rgba(0,0,0,0.00)") bump(bgColors, bg);
    bump(fgColors, toHex(cs.color));
    if (parseFloat(cs.borderTopWidth) > 0) bump(borderColors, `${cs.borderTopWidth} ${toHex(cs.borderTopColor)}`);
    if (cs.borderRadius && cs.borderRadius !== "0px") bump(radii, cs.borderRadius);
    if (cs.boxShadow && cs.boxShadow !== "none") bump(shadows, cs.boxShadow);
    if (cs.transitionTimingFunction && cs.transitionDuration !== "0s") {
      bump(transitions, `${cs.transitionDuration} ${cs.transitionTimingFunction}`);
    }
    for (const prop of ["paddingTop", "paddingLeft", "gap", "rowGap"]) {
      const px = Math.round(parseFloat(cs[prop]) || 0);
      if (px >= 4 && px <= 160) bump(spacings, `${px}px`);
    }
  }

  const sampleTypo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      selector,
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing,
      color: toHex(cs.color),
    };
  };

  const nav = document.querySelector("header, nav");
  const h1 = document.querySelector("h1");
  const primaryBtn = document.querySelector("main a.btn, main button, .cta, [role='button']");
  const bodyBg = toHex(getComputedStyle(document.body).backgroundColor);
  const bodyFg = toHex(getComputedStyle(document.body).color);

  return {
    viewport: { width: window.innerWidth, height: window.innerHeight, scrollWidth: document.documentElement.scrollWidth },
    bodyPair: { bg: bodyBg, fg: bodyFg, contrastRatio: contrast(bodyFg, bodyBg) },
    foldMetrics: {
      navHeightPx: nav ? Math.round(nav.getBoundingClientRect().height) : 0,
      h1BottomPx: h1 ? Math.round(h1.getBoundingClientRect().bottom) : null,
      primaryCtaBottomPx: primaryBtn ? Math.round(primaryBtn.getBoundingClientRect().bottom) : null,
    },
    typography: {
      h1: sampleTypo("h1"),
      h2: sampleTypo("h2"),
      h3: sampleTypo("h3"),
      body: sampleTypo("p, body"),
      code: sampleTypo("code, pre, .mono"),
      button: sampleTypo("button, .btn"),
    },
    topBackgrounds: topN(bgColors, 8),
    topTextColors: topN(fgColors, 8),
    topBorders: topN(borderColors, 6),
    topRadii: topN(radii, 8),
    topShadows: topN(shadows, 5),
    topSpacings: topN(spacings, 12),
    topTransitions: topN(transitions, 6),
  };
})();
```

---

## 2. WCAG 2.1 Relative Luminance & Contrast Math

Never eyeball contrast. Always calculate exact contrast ratio from sRGB channels `R8, G8, B8 in [0..255]`:

```js
function srgbChannelToLinear(c8) {
  const s = c8 / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = srgbChannelToLinear((n >> 16) & 255);
  const g = srgbChannelToLinear((n >> 8) & 255);
  const b = srgbChannelToLinear(n & 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexFg, hexBg) {
  const l1 = relativeLuminance(hexFg);
  const l2 = relativeLuminance(hexBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
```

### Mandatory Contrast Floors

| Element Type | Minimum Ratio (WCAG AA) | Recommended Craft Floor |
|---|---|---|
| Body copy (`< 18px` normal, `< 14px` bold) | `4.5:1` | `>= 7.0:1` primary, `>= 4.8:1` muted |
| Display headings (`>= 24px` normal, `>= 18.66px` bold) | `3.0:1` | `>= 10.0:1` |
| Input borders, focus rings, icon buttons | `3.0:1` | `>= 3.5:1` |
| Disabled controls (explicitly non-interactive) | Exempt | Visually unmistakable (`opacity: 0.45`, `cursor: not-allowed`) |

---

## 3. Spacing GCD & Concentric Radius Rules

1. **Deriving the Base Unit:**
   - Take the top 8 spacing values (ignoring `0px`, `1px`, `2px`).
   - If `>= 80%` are divisible by `8`, declare `base = 8px` with `4px` micro-steps.
   - Otherwise check divisibility by `4`; snap rogue values (e.g., `15px` -> `16px`, `22px` -> `24px`) and record the normalization note in `DESIGN.md`.
2. **Concentric Nesting Formula:**
   - Whenever an inner element (button, thumbnail, input, nested tile) sits inside a rounded container with padding `P`, require:
     `R_inner = max(4px, R_outer - P)`
   - Example: Outer card `18px` radius + `10px` padding -> inner image/button uses `8px` radius.

---

## 4. Screenshot-Only Extraction Protocol (When No DOM Is Available)

When extracting from a PNG/JPG/WebP screenshot:
1. **Color Sampling:** Avoid JPEG edge ringing—sample `5×5 px` median interiors of flat surfaces, never 1px antialiased text strokes.
2. **Font Classification:** Classify by observable geometry:
   - *Neo-Grotesque Sans* (uniform stroke, tight apertures)
   - *Geometric Sans* (circular `o`, single-story `a`)
   - *Editorial High-Contrast Serif* (hairline serifs, vertical stress)
   - *Technical Monospace* (equal advance width, slashed/dotted zero)
   Pair with an open/system font stack that preserves x-height and width ratio.
3. **Proportion Measurement:** Record header height, container horizontal margins, hero vertical alignment, and column count as percentages of the image width/height, then map onto a `1440×900` desktop grid.
4. **Honest Provenance Tagging:** Suffix screenshot-derived values with `(sampled)` so downstream engineers know they may refine exact font files if licensed assets are later supplied.
