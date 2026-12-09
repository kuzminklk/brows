# Visual language — black + hot-pink editorial

Status: implementation contract for the first build. Owner: designer. The binding direction
lives in [brief.md](brief.md); this document records how it is implemented and how new work must
extend it. Reference capture:
[reference/fearless-beauty-behance.png](reference/fearless-beauty-behance.png).

## The idea

The site is a fashion-magazine spread, not a SaaS landing. Black is the room, warm paper and
pale blush are the breathing pauses, and hot pink is the single accent used like ink — hairline
rules, chapter numbers, italic accent words, hover states, one full statement chapter. Layout is
asymmetric: a wide photographic column next to a narrow text rail, oversized display type used
as layout material, hard crops, 1px hairlines, square corners.

Two brand facts drive the system:

1. **Hot pink is `#f92385`** — the studio's real accent colour on its DIKIDI profile, used like
   ink rather than decoration. It is not a millennial pastel and there is no second accent.
2. **The mark is a chunky pixel heart** — the studio's real DIKIDI avatar is a pink square with a
   black pixel heart and pixel lettering. The heart is redrawn here as crisp SVG on an
   **11 × 10 pixel grid**; the pixel lettering is _not_ recreated. The site wordmark is type
   (Inter Tight 800 uppercase). The raster avatar (`public/images/brand/studio-logo.jpg`) is a
   reference only and must never be used as the site logo.

## Implementation files

| Concern          | File                                                          |
| ---------------- | ------------------------------------------------------------- |
| Tokens           | `src/styles/tokens.css`                                       |
| Reset + document | `src/styles/base.css`                                         |
| Global helpers   | `src/styles/components.css`                                   |
| Brand vectors    | `public/brand/mark.svg`, `wordmark.svg`, `favicon.svg`        |
| Brand rasters    | `public/brand/apple-icon.png`, `icon-192.png`, `icon-512.png` |
| OG covers        | `public/og/og-ru.jpg`, `og-be.jpg`, `og-en.jpg`               |
| Asset generator  | `scripts/generate-brand-assets.mjs`                           |
| UI primitives    | `src/components/ui/**`                                        |

The root layout imports the three global stylesheets in this order: `tokens.css` → `base.css` →
`components.css`. Fonts are wired there with `next/font` and exposed as `--font-display`
(Inter Tight), `--font-body` (Manrope) and `--font-accent` (Cormorant Garamond italic).

## Palette

| Token         | Value     | Role                                                                             |
| ------------- | --------- | -------------------------------------------------------------------------------- |
| `--ink`       | `#0a0a0b` | Dominant surface: hero, gallery, booking, footer; primary type on light surfaces |
| `--paper`     | `#f5f0ea` | Warm off-white surface; primary type on ink                                      |
| `--blush`     | `#ffd7e6` | Pale pink breathing surface: interlude, Instagram strip                          |
| `--pink`      | `#f92385` | The only accent: rules, numbers, large words, fills, hover, focus                |
| `--off-white` | `#ffffff` | Maximum-emphasis display on ink only (`--fg-strong`)                             |

Measured WCAG 2.x contrast ratios (sRGB, relative luminance):

| Pair             | Ratio   | Allowed use                                               |
| ---------------- | ------- | --------------------------------------------------------- |
| ink on paper     | 17.47:1 | Any size (default body pair)                              |
| ink on blush     | 15.19:1 | Any size                                                  |
| off-white on ink | 19.79:1 | Any size; `--fg-strong` display emphasis                  |
| paper on ink     | 17.47:1 | Any size (default body pair)                              |
| pink on ink      | 5.28:1  | AA normal text — but still reserved for accents           |
| ink on pink      | 5.28:1  | Any size (the pink chapter's only text pair)              |
| pink on paper    | 3.31:1  | **Large text only** (≥ 24px, or ≥ 19px bold) and graphics |
| pink on blush    | 2.87:1  | **Decorative only** — never text, never UI state          |
| white on pink    | 3.75:1  | Not used (ink on pink is the pair)                        |

Rules derived from the table:

- Body copy is never pink. Pink body-sized text is only allowed on ink (`--accent-text`).
- On paper, pink is a large-type and graphics colour (`--accent-display`, 3.31:1 ≥ 3:1 for large
  text and non-text).
- On blush and on the pink chapter, accents fall back to ink. Pink on blush fails both AA text
  and non-text contrast, so components switch automatically to ink.
- `--fg-muted` is an explicit per-surface blend, never a raw grey: 8.68:1 on ink, 5.79:1 on
  paper, 5.87:1 on blush — all AA for normal text.
- Hairlines are decorative separators (≈1.35–1.50:1 against their surface) and never carry
  information on their own; controls are identified by their text label. Focus rings are the
  accessibility boundary and meet ≥ 3:1 on every surface (see Accessibility).

## Surfaces

Every surface class scopes the semantic colour tokens **and** sets the background/colour pair.
A section or nested panel must declare a surface before using `--surface-fg`, `--fg-strong`,
`--fg-muted`, `--hairline`, `--hairline-strong`, `--accent-display`, `--accent-text` or
`--focus-color`. `.on-ink` is the default on `:root`.

| Class       | Background | Text  | `--fg-muted` | `--accent-display` | `--accent-text` | `--focus-color` |
| ----------- | ---------- | ----- | ------------ | ------------------ | --------------- | --------------- |
| `.on-ink`   | ink        | paper | 70% paper    | pink               | pink            | pink            |
| `.on-paper` | paper      | ink   | 64% ink      | pink               | ink             | pink            |
| `.on-blush` | blush      | ink   | 66% ink      | ink                | ink             | ink             |
| `.on-pink`  | pink       | ink   | ink          | ink                | ink             | ink             |

- `--accent-display` is the accent for large/display type and graphics; `--accent-text` is the
  AA-safe accent for small text and UI. Use the semantic token, not `--pink`, for type.
- `--fg-strong` is off-white on ink and ink elsewhere; reserved for the one hero/max-emphasis
  line.
- Surface assignment across the page (one-page order): hero `ink` → marquee `ink` → manifesto
  `pink` (the single full statement chapter) → about `paper` → services `paper` → team `paper`
  → gallery `ink` → reviews `paper` (or `blush` if it needs a pause) → Instagram strip `blush`
  → booking `ink` → footer `ink`. Blush is a pause, never a third of the page. There is exactly
  one full-pink chapter.
- Nesting a surface re-scopes colours for its subtree; use this for inset panels instead of
  hardcoding inverse colours.

## Typography (summary — full rules in [typography.md](typography.md))

- Display: Inter Tight 800 uppercase, tracking `-0.045em`, leading `0.88`, up to
  `clamp(4rem, 13vw, 12rem)`.
- Body: Manrope 400/500/600, 16–19px, leading 1.55.
- Accent: Cormorant Garamond italic for 1–3 emphasis words per page, set in
  `--accent-display` (pink on ink/paper, ink on blush/pink).
- Metadata: uppercase Manrope 11–12px, tracking `0.14em`.

## Grid and layout

- 12-column editorial grid, `--container-max: 90rem` (1440px), `--gutter`:
  `clamp(1.25rem, 4vw, 3.5rem)`, `--grid-columns: 12`.
- Section rhythm `--section-gap: clamp(4.5rem, 10vw, 10rem)`; tighter variants
  `--section-gap-tight` and the `.section-flush` helper for full-bleed strips.
- Text rails stay narrow: `--rail: 34ch` for lead paragraphs and captions, `--measure: 62ch`
  for long-form pages (privacy).
- Composition rules: one dominant photo per view, hard crops and edge bleeds, a wide photo
  column next to a narrow rail, big negative space, hairlines instead of boxes, chapter numbers
  as metadata. Nothing is centred by default; asymmetry is the default, not an accident.
- Corners: 0–2px only (`--radius-0/1/2`). The single exception is the mobile sticky booking
  control (`--radius-pill`), which the brief explicitly calls a pill.
- No gradients, no glow, no soft shadows, no glassmorphism, no rounded cards.

### Spacing scale

`--space-1..10` = 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Component-local spacing uses the
scale; page rhythm uses `--section-gap`; horizontal padding uses `--gutter`.

## Photography and imagery

- Every photograph is black and white: `filter: grayscale(1) contrast(1.06)` (`--photo-filter`),
  applied with the global `.photo-bw` class.
- Exactly one pink duotone is reserved per page (hero collage tile or rating badge), built with
  the global `.duotone-pink` wrapper (`mix-blend-mode: multiply` over `--pink`).
- Only real studio material: `public/images/hero/**`, `studio/**`, `gallery/**`, `masters/**`,
  curated Instagram files. No stock people, no generated faces, no hotlinked Instagram CDN.
- Captions only come from real post captions; no invented before/after claims. Masters without
  an avatar (Ксюша) get a typographic initial tile, never a stock portrait.
- Empty or awkward slots use rule-based typographic compositions (`DecorativeRule`, big index
  numbers, display type), never filler photography.

### Pixel-heart usage rules

1. The heart exists as vector geometry on an 11 × 10 grid. Canonical sources:
   `public/brand/mark.svg` (currentColor), `src/components/ui/PixelHeart.tsx` (React,
   aria-hidden, currentColor) and the same path embedded in the favicon/icons/OG generator. Keep
   the path data in sync — it is the only accepted heart geometry.
2. The heart is pink on ink/paper, ink on pink; it is never multi-coloured and never outlined.
3. One meaningful heart per composition (mark in the wordmark lockup, favicon, one OG cover
   graphic, or the `DecorativeRule` divider). It is a motif, not wallpaper: no repeating heart
   backgrounds.
4. Scale it on whole pixels where possible and keep square pixels: no stretching, rotation,
   rounded corners, glow, or partial opacity.
5. The heart is decorative (`aria-hidden`); the brand name is always available as text
   (`Wordmark`).
6. Never use the raster studio avatar as the site logo; the original lettering is not recreated.

### Wordmark

- On-site: `Wordmark` from `@/components/ui` — Inter Tight 800 uppercase «ОХ БРОВИ» in
  `currentColor`, optional pixel-heart mark, tracking locked at `-0.045em`. Size it from the
  parent; do not re-create it per component.
- Static/external: `public/brand/wordmark.svg` (type-based, currentColor). It targets Inter
  Tight and falls back to condensed system grotesques.
- Never a script logo, never a rounded badge, never the full «СТУДИЯ «ОХ БРОВИ»» lockup.

## Components

Global helpers from `src/styles/components.css` (plain classes — safe to compose with CSS
Modules):

| Class                                                                            | Purpose                                                             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `.container`                                                                     | max-width 90rem + gutter padding                                    |
| `.section`, `.section-tight`, `.section-flush`                                   | vertical rhythm                                                     |
| `.label`, `.label-accent`                                                        | 11px uppercase metadata; accent uses the AA-safe per-surface colour |
| `.accent`                                                                        | serif italic accent word (display sizes only)                       |
| `.rule`, `.rule-strong`, `.rule-pink`                                            | hairlines                                                           |
| `.btn`, `.btn-pink`, `.btn-ink`, `.btn-ghost` (also `.btn--pink`, `.btn--ghost`) | actions; 48px minimum target, invert-on-hover variants              |
| `.link-arrow`                                                                    | uppercase inline link with hairline + moving arrow                  |
| `.photo-bw`, `.duotone-pink`                                                     | photography treatment                                               |
| `.marquee`, `.marquee-track`, `.marquee-group`, `.marquee-item`                  | CSS-only marquee (used by the `Marquee` primitive)                  |
| `.sr-only`, `.skip-link`                                                         | accessibility helpers                                               |

React primitives in `src/components/ui` (barrel `@/components/ui`, all localized strings are
props — no user-facing copy is hardcoded):

| Primitive          | API (summary)                                                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `SectionHeading`   | `{eyebrow?, index?, label?, title, accent?, lead?, level?, id?, className?}` — meta row + display title + accent + lead rail |
| `Reveal`           | `{children, as?, delay?, className?, once?, threshold?}` — below-the-fold reveal, reduced-motion aware                       |
| `Marquee`          | `{items, speedSeconds?, direction?, className?}` — CSS animation, aria-hidden duplicate copy                                 |
| `Lightbox`         | `{items, index, onClose, onIndexChange, dialogLabel, labels, counterTemplate?}` — controlled, keyboard dialog                |
| `Rule`, `PinkRule` | `{tone?: 'hairline' \| 'strong' \| 'pink', className?}`                                                                      |
| `DecorativeRule`   | `{className?}` — hairline split by a small pixel heart, aria-hidden                                                          |
| `Wordmark`         | `{mark?, className?}` — currentColor type lockup with optional heart                                                         |
| `PixelHeart`       | `{className?}` — decorative currentColor heart                                                                               |
| `cx`               | class-name join helper                                                                                                       |

New sections compose these plus their own CSS Module. Do not re-implement typography scales,
buttons, rules, photo treatment or the lightbox locally.

## Accessibility

- One `h1` per page; semantic landmarks; skip link via `.skip-link` (never removed).
- Focus: `:focus-visible` outline is `--focus-width` (2px), offset `--focus-offset` (3px),
  colour `--focus-color` per surface. Ratios: pink on ink 5.28:1, pink on paper 3.31:1, ink on
  blush 15.19:1, ink on pink 5.28:1 — all ≥ 3:1. Never remove focus styles; never replace the
  outline with a shadow.
- Hit targets: `.btn` min-height 48px; lightbox controls 48 × 48px.
- The lightbox is a controlled `role="dialog" aria-modal="true"` with Escape/arrow keys, Tab
  trap, focus restoration, scroll lock and an `aria-live` counter; labels arrive as localized
  props.
- Text contrast is enforced through the per-surface accent tokens described above; decorative
  hairlines and the pixel heart are not information carriers.
- `prefers-reduced-motion: reduce` removes all animation globally and renders reveals visible
  (see [motion.md](motion.md)).
- Language switch and other content changes use `aria-live` where the UI changes in place;
  external links opened in a new tab use `rel="noopener noreferrer"` and a visible/announced
  hint from the message catalogue.

## Do / Don't

**Do**

- declare a surface on every section and inset panel;
- use `--accent-display` for big pink type and `--accent-text` for small pink UI;
- let display type set the layout: huge lines, tight tracking, hard crops, edge bleeds;
- keep the grid asymmetric and the text rails narrow;
- use hairlines, space and scale to separate content;
- keep exactly one full-pink chapter and one reserved pink duotone per page;
- keep the pixel heart crisp and singular.

**Don't**

- no Tailwind, UI kit, icon library, animation/carousel library — hand-written CSS only;
- no gradients, glow, blur, soft shadows, rounded cards, glassmorphism;
- no colour photography competing with pink;
- no pink body copy, no pink on blush/blush-level surfaces at any size;
- no second accent colour (no red, purple, teal, "beauty pastel" gradients);
- no stock photos of anonymous people presented as the team or clients;
- no invented prices, reviews, captions, bios or claims;
- no hardcoded user-facing copy in components — strings are props from `messages/` /
  `src/content/`.

## Assets map

```
public/brand/mark.svg          pixel-heart mark, currentColor, 11x10 grid
public/brand/wordmark.svg      type-based ОХ БРОВИ wordmark, currentColor
public/brand/favicon.svg       pink tile + ink heart (browser favicon)
public/brand/apple-icon.png    180x180 apple-touch icon
public/brand/icon-192.png      PWA icon
public/brand/icon-512.png      PWA icon
public/og/og-ru.jpg            localized OG cover 1200x630
public/og/og-be.jpg            localized OG cover 1200x630
public/og/og-en.jpg            localized OG cover 1200x630
```

OG covers are generated from `messages/{locale}.json` (`site.tagline`) with documented
fallbacks; re-run `node scripts/generate-brand-assets.mjs` after localization copy changes.
