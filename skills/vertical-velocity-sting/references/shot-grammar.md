# Shot Grammar — Vertical Velocity Sting (`vertical-velocity-sting`)

This shot-grammar library defines **6 high-key vertical UI motion shots** engineered for `9:16` (`1080×1920`) short-form social feeds. Every primary visual anchor stays strictly inside the safe center zone (`18% – 78%` vertical height) so Reels, TikTok, and Shorts UI chrome never occludes copy.

---

## 01. `EMBLEM_PULSE` — Centered Brand Poster Opener (Frame 0)
- **Duration**: `1.2s – 1.8s` (default `0.00s – 1.40s`)
- **Framing**: Stacked 3-layer geometric emblem + tightly tracked bold brand wordmark centered on a clean studio backdrop, occupying `~18%` total height with ample negative space.
- **Physics**: Frame 0 opens in a complete poster state (no fade-from-black); the three emblem plates perform a micro `0.35s` settling lock (`±6px`).
- **Transition**: Crisp hard cut into `CARD_PUSH_TYPE`.

## 02. `CARD_PUSH_TYPE` — Floating Card Settle + Macro Camera Push-In
- **Duration**: `2.0s – 2.8s` (default `1.40s – 3.70s`)
- **Framing**: Pure-white `28px`-radius floating card spanning `76%` width (`820px`) with a large soft studio drop shadow, housing a heading, two inputs, and a full-width accent CTA button.
- **Physics**:
  - First `0.70s`: card enters cleanly (`scale 0.92 -> 1.0`).
  - Camera smoothly pushes in (`1.0x -> 1.38x`) biased toward the active input field while typing the handle deterministically at `22 chars/s` with a crisp caret.
- **Transition**: Hard cut at peak magnification into `METRIC_SNAP`.

## 03. `METRIC_SNAP` — Oversized Tabular Counter Snap
- **Duration**: `1.4s – 2.0s` (default `3.70s – 5.45s`)
- **Framing**: Muted `26px` eyebrow label centered above a bold `156px` comma-formatted numeral for unmistakable scale contrast.
- **Physics**: Counter follows `counter_snap (0.12, 1, 0.22, 1)`—rapid climb into an instant deceleration lock on `metricTarget`, finished with a 6-frame `1.03 -> 1.00` micro-settle.
- **Transition**: On-beat hard cut into `NAV_ALIGN_LOCK`.

## 04. `NAV_ALIGN_LOCK` — Staggered Horizontal Alignment + Active Pill
- **Duration**: `2.0s – 2.6s` (default `5.45s – 7.80s`)
- **Framing**: Five left-aligned `64px` bold navigation labels (`96px` vertical pitch) centered vertically.
- **Physics**:
  - First `0.90s`: each row glides from alternating horizontal offsets (`-140px / +95px / -210px`) with `0.07s` stagger onto a crisp invisible left margin.
  - `0.25s` after lock: a soft tinted accent pill sweeps cleanly behind the active item and switches its text ink to primary accent.
- **Transition**: Crisp hard cut into `CURSOR_POPOVER`.

## 05. `CURSOR_POPOVER` — Center Pill CTA + Vector Cursor Dropdown
- **Duration**: `2.0s – 2.6s` (default `7.80s – 10.20s`)
- **Framing**: A single high-contrast accent CTA pill (`+ Create`) dead-center in studio negative space; clicking unfurls a `520px`-wide floating white menu card with 3 quick actions.
- **Physics**:
  - High-contrast black-and-white vector pointer glides along a smooth bezier arc from lower-right to the CTA edge.
  - At `8.65s`: button depresses (`scale 0.93x` spring rebound + soft ripple) while the popover card expands from its top anchor with `0.08s` staggered row reveals.
- **Transition**: Clean cut into `OUTRO_LOCKUP`.

## 06. `OUTRO_LOCKUP` — Loop-Ready Brand Endplate
- **Duration**: `1.6s – 2.2s` (default `10.20s – 12.00s`)
- **Framing**: Returns to Shot 1's centered geometric emblem + bold wordmark, adding a two-tone tagline directly below (bold primary lead + muted tail, e.g., *Every signal, in one place.*).
- **Physics**: Emblem plates step smoothly into alignment as the tagline rises `18px`, holding `0.90s` clean stillness so short-form platforms loop seamlessly back into `EMBLEM_PULSE`.

---

## Pacing Assembly Recipes

| Cut | Duration | Sequence |
|---|---|---|
| **Standard 12s Social Sting *(Default)*** | `12.0s` | `EMBLEM_PULSE (1.4s)` → `CARD_PUSH_TYPE (2.3s)` → `METRIC_SNAP (1.75s)` → `NAV_ALIGN_LOCK (2.35s)` → `CURSOR_POPOVER (2.4s)` → `OUTRO_LOCKUP (1.8s)` |
| **8s Ultra-Fast Hook Cut** | `8.0s` | `EMBLEM_PULSE (1.1s)` → `METRIC_SNAP (1.5s)` → `NAV_ALIGN_LOCK (1.9s)` → `CURSOR_POPOVER (2.0s)` → `OUTRO_LOCKUP (1.5s)` |

---

## Built-In Studio Palettes & Safe-Zone Material Rules

1. **`cobalt-studio` *(default)***: Porcelain canvas `#F6F7FA`, pure-white cards `#FFFFFF`, obsidian ink `#12131A`, electric cobalt `#4B3DF5`, lavender active pill `#EAE8FF`.
2. **`tangerine-paper`**: Warm art-paper `#FBF8F3`, crisp white cards `#FFFFFF`, espresso ink `#181412`, signal tangerine `#EC5524`, pale apricot `#FCEAE3`.
3. **`obsidian-volt`**: Deep carbon `#0D1017`, elevated slate `#171B26`, snow ink `#F5F7FB`, electric volt `#C7F33C`.

- **9:16 Safe Zone:** Keep all primary visuals inside `18%–76%` vertical height and `>= 8%` horizontal margin so Reels/TikTok/Shorts UI overlays never cover copy.
- **Elevation:** Outer card radius `28px`, input `14px`, button `16px`, paired with wide soft studio shadows (`blur 56px, offsetY 22px`).

---

## Optional Audio & SFX Cue Sheet (`128 BPM`)

- `0.00s`: Soft ascending triad startup chime.
- `1.45s`: Airy card spring pop.
- `2.15s – 3.15s`: Soft mechanical keystrokes synced to character reveals.
- `3.70s – 4.75s`: Rapid odometer tick resolving in a single crisp bell at `4.75s`.
- `5.55s – 6.45s`: Five sliding ticks as nav rows align + tactile snap on pill lock.
- `8.65s`: Crisp mouse click + soft pneumatic popover unfurl.
- `10.25s`: Bright resolving chord tailing cleanly into `0.00s` loop replay.
