# Typography — display grotesque, humanist body, serif whisper

Status: implementation contract. Owner: designer. Art-direction constraints live in
[brief.md](brief.md); the visual system summary is in
[visual-language.md](visual-language.md).

## Families

All three families are loaded at build time by the root layout through `next/font/google`
(self-hosted, zero runtime font requests) and exposed as CSS custom properties.

| Role      | Family                          | Weights       | next/font variable | Look                                                  |
| --------- | ------------------------------- | ------------- | ------------------ | ----------------------------------------------------- |
| Display   | **Inter Tight**                 | 500, 700, 800 | `--font-display`   | Tight neutral grotesque, uppercase, negative tracking |
| Body / UI | **Manrope**                     | 400, 500, 600 | `--font-body`      | Humanist sans, sentence case, comfortable leading     |
| Accent    | **Cormorant Garamond** (italic) | 400 italic    | `--font-accent`    | High-contrast serif whisper against the grotesque     |

All three ship `cyrillic` / `cyrillic-ext` subsets (verified against the Google Fonts CSS
output): Russian, Belarusian (ў, і) and English are covered by the same families, so the
trilingual site never swaps fonts between locales.

**Consuming the variables.** The variables may be attached to `<html>` (preferred) or `<body>`
by the layout. CSS must therefore always append the fallback stack instead of resolving it at
`:root`:

```css
display: var(--font-display), var(--fallback-display);
body: var(--font-body), var(--fallback-body);
accent: var(--font-accent), var(--fallback-accent);
```

`--fallback-display: 'Inter Tight', 'Helvetica Neue', 'Arial Narrow', Arial, sans-serif;`
`--fallback-body: 'Manrope', 'Helvetica Neue', Arial, sans-serif;`
`--fallback-accent: 'Cormorant Garamond', 'Times New Roman', Georgia, serif;`

Never import, download or `@font-face` a font inside a component — typography is wired once in
the layout.

## Scale

Fluid `clamp()` scale from `src/styles/tokens.css`. Values are the design contract; do not
hand-pick font sizes per section.

| Token             | Clamp                                      | Rendered size | Use                                         | Leading                    | Tracking                        |
| ----------------- | ------------------------------------------ | ------------- | ------------------------------------------- | -------------------------- | ------------------------------- |
| `--text-mega`     | `clamp(4rem, 13vw, 12rem)`                 | 64–192px      | hero `h1` only                              | `--leading-display` (0.88) | `--tracking-display` (-0.045em) |
| `--text-display`  | `clamp(2.75rem, 7.5vw, 6.5rem)`            | 44–104px      | section `h2` (SectionHeading title)         | `--leading-display` (0.88) | `--tracking-display`            |
| `--text-title`    | `clamp(1.75rem, 3.5vw, 3rem)`              | 28–48px       | `h3`, big numbers, service category titles  | `--leading-heading` (1.02) | `--tracking-title` (-0.03em)    |
| `--text-subtitle` | `clamp(1.25rem, 2vw, 1.75rem)`             | 20–28px       | `h4`, master names, review quotes           | `--leading-heading`        | `--tracking-title`              |
| `--text-lead`     | `clamp(1.125rem, 1.4vw, 1.375rem)`         | 18–22px       | lead paragraphs, manifesto statement        | `--leading-body` (1.55)    | normal                          |
| `--text-body`     | `clamp(1rem, 0.95rem + 0.25vw, 1.1875rem)` | 16–19px       | body copy                                   | `--leading-body` (1.55)    | normal                          |
| `--text-small`    | `0.9375rem`                                | 15px          | captions, footnotes, review source          | `--leading-body`           | normal                          |
| `--text-meta`     | `0.8125rem`                                | 13px          | dense metadata, prices, durations           | `--leading-tight` (1.15)   | normal                          |
| `--text-label`    | `0.6875rem`                                | 11px          | uppercase labels, eyebrows, chapter numbers | `--leading-label` (1.1)    | `--tracking-label` (0.14em)     |
| `--text-label-lg` | `0.75rem`                                  | 12px          | uppercase buttons, links, sticky pill       | `--leading-label`          | `--tracking-label`              |

Leading tokens: `--leading-display 0.88`, `--leading-heading 1.02`, `--leading-tight 1.15`,
`--leading-body 1.55`, `--leading-label 1.1`.
Tracking tokens: `--tracking-display -0.045em`, `--tracking-title -0.03em`,
`--tracking-label 0.14em`.
Weights: `--weight-regular 400`, `--weight-ui 500`, `--weight-strong 600`,
`--weight-display 800`.

## Rules

**Display (Inter Tight).**

- Uppercase always; sentence case never appears in display type.
- Weight 800 for hero/section titles, 700 for smaller display lines, 500 for quote-like display
  fragments. Never synthesise a weight the layout does not load.
- Tracking is negative and fixed by the token; `line-height` stays below 1 (0.88–1.02). Lines
  are allowed to nearly touch — that is the editorial texture.
- Display type is layout material: full-bleed lines, ragged right, intentional orphans, words
  split across grid columns. Still keep each line readable and do not let type run under the
  sticky header.
- Section titles use `--text-display-fit` in `SectionHeading`: the same display step, capped on
  narrow viewports so a long uppercase word such as «ПРОСТРАНСТВО,» still fits the 320px reflow
  width (WCAG 1.4.10). Below 420px an unusually long word wraps instead of clipping; desktop
  line breaks are unchanged. Hero `h1` keeps `--text-mega`.
- Do not letter-space display type positively, do not use title case, do not add text shadows.

**Body (Manrope).**

- Sentence case, `--text-body` for paragraphs, `--weight-regular` for body and `--weight-ui`
  for interface labels, `--weight-strong` for emphasis.
- Paragraph measure is narrow: `--rail: 34ch` for rails/captions, `--measure: 62ch` for
  long-form privacy text. Never full-width body columns.
- `--fg-muted` for secondary copy only — it still clears AA (5.79:1 on paper, 8.68:1 on ink).

**Labels and metadata (Manrope).**

- Uppercase, 11–12px, `letter-spacing: 0.14em`, leading 1.1.
- Chapter numbering `01 / Манифест` is a single localized `eyebrow` string, not assembled from
  fragments in the component. Colours: `.label` muted; `.label-accent` uses `--accent-text`,
  which is pink on ink and ink on light surfaces (AA-safe by design).
- Numbers in counters and prices use `font-variant-numeric: tabular-nums` where they change or
  align (lightbox counter, price tables).

**Accent (Cormorant Garamond italic).**

- 1–3 emphasis words per page — the “beauty” voice. Usually the `accent` line of
  `SectionHeading`, or one word inside the hero.
- Never uppercase, never bold, never tracked; tracking resets to `0` and `text-transform: none`.
- Colour: `--accent-display` (pink on ink and paper, ink on blush and the pink chapter). Because
  the pink/paper contrast is 3.31:1, accent words are display-size only (≥ 24px).
- Never used for UI labels, buttons, body copy or prices — it is an editorial whisper, not a
  functional face.

## Hierarchy examples

```
Hero:        eyebrow (label) → h1 display + accent word → lead (rail) → actions
Section:     eyebrow (01 / Услуги) → h2 display + accent line → lead (rail)
Card/row:    h3 title (display, uppercase) → meta (price/duration) → small copy
Quote:       text-subtitle body serif? — no: Manrope 500, accent italic only for the name
Footnote:    text-small, --fg-muted
```

## Do / Don't

**Do**

- use the token scale, leading and tracking — no one-off `font-size` values;
- set headings through `SectionHeading` or the `h1–h6` base styles;
- keep display lines uppercase and tight, and body lines short;
- use `tabular-nums` for aligned/changing numerals;
- let Cyrillic and Latin share the same families (no per-locale font swapping).

**Don't**

- don't load another font, add `@font-face`, or use a system UI stack for display;
- don't use `font-weight` values the layout did not load (synthesised bold);
- don't set pink body-sized accent text on paper/blush;
- don't use uppercase for body copy or long Russian sentences;
- don't add drop shadows, outlines, gradients or skew to type;
- don't hardcode user-facing strings in typographic components — copy comes from `messages/`.
