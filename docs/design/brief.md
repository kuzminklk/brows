# Ох Брови — design brief (v1, Lead-owned)

**Status:** approved direction for the first build. Implementation details may evolve in
`docs/design/visual-language.md`, owned by the designer, but the constraints below are binding.

## What we are building

A trilingual (RU default / BE / EN) editorial one-page website for **«Ох Брови»** — a brow,
lash, nail, permanent-makeup and tattoo beauty studio at ул. Советская, 3, Волковыск, Belarus.
The site is a portfolio-grade calling card whose only conversion goals are:

1. book through the studio's public DIKIDI profile,
2. call or write on Instagram,
3. find the studio (address + map link).

There is no backend, no form payload, no cookies and no analytics. All actions are external
links, safely opened in a new tab where appropriate.

## Reference and its transformation

Visual reference: **“Fearless Beauty — Salon Website”** by Shane UX/UI on Behance
(<https://www.behance.net/gallery/258254595/Fearless-Beauty-Salon-Website>, local capture:
[`reference/fearless-beauty-behance.png`](reference/fearless-beauty-behance.png)).

What we borrow from the reference:

- oversized, tightly-set grotesque display lines (`FEARLESS BEAUTY.` energy) used as layout
  material, not just text;
- **black-and-white editorial photography** with hard crops, collage offsets and zero rounded
  softness;
- thin hairline rules, index numbers, tiny uppercase metadata, huge negative space;
- asymmetry: a wide photo column next to a narrow text rail, not a centered card grid;
- the page reads like a fashion magazine spread, not a SaaS landing.

What we change: the reference is black/red; «Ох Брови» is **black + pink**. The pink is not a
generic millennial pastel — it is the studio's real DIKIDI brand colour `#f92385` (hot magenta
pink), used like ink: rules, big numbers, italic accent words, hover states, one full pink
chapter. No red, no purple, no gradients, no glow.

## Art direction

**Mood:** fearless, feminine, editorial, a little punk. A beauty studio that knows its worth.
Black is the dominant surface; warm paper and blush are the breathing pauses; hot pink is the
single accent used with discipline.

**Surfaces (alternate deliberately, chapter by chapter):**

- `ink` — `#0a0a0b` near-black (hero, gallery, booking, footer). Off-white text.
- `paper` — `#f5f0ea` warm off-white (about, services, team). Near-black text.
- `blush` — `#ffd7e6` pale pink (manifesto / interlude / instagram strip). Near-black text.
- one **statement chapter** in full hot pink `#f92385` with black text — the manifesto.

Large photos are black and white (`filter: grayscale(1) contrast(1.06)`) on every surface.
The single pink photograph/duotone is reserved for one hero collage tile or the rating badge.
No colour photography competing with pink accents.

**Typography:**

- Display: **Inter Tight** (Google Fonts, Cyrillic + Latin), weights 500/700/800, uppercase,
  `letter-spacing: -0.045em`, line-height 0.86–0.92. Sizes up to `clamp(4rem, 13vw, 12rem)`.
- Body/UI: **Manrope** (Cyrillic + Latin), 400/500/600, sentence case, 16–19px, line-height
  ~1.55. Uppercase tracked labels at 11–12px / 0.14em for metadata.
- Accent italic: **Cormorant Garamond italic** for 1–3 emphasis words per page (pink, on ink or
  paper) — the “beauty” voice against the brutal grotesque.
- Wordmark: `ОХ БРОВИ` in Inter Tight 800 uppercase, or an inline-SVG mark the designer draws;
  never a script logo, never a rounded badge.

**Layout grammar:**

- 12-column editorial grid, gutters `clamp(1.25rem, 4vw, 3.5rem)`, max width ~90rem.
- Section numbering `01 — МАНИФЕСТ`, `02 — УСЛУГИ` as tiny uppercase metadata.
- Hairlines `1px` at 12–18% contrast; square corners (0–2px radius only).
- Big photos bleed to one edge; text rails stay narrow (≤ 34ch).
- Generous vertical rhythm: sections `clamp(4.5rem, 10vw, 10rem)` padding.
- Mobile: single column, display type still huge (`clamp`), photos full-bleed, sticky booking
  pill at the bottom (small, black/pink) that disappears under reduced motion if it animates.

**Motion:** restrained. Reveal-on-scroll (opacity + 16px translate), a running marquee strip
(`OH BROVI · БРОВИ · РЕСНИЦЫ · МАНИКЮР`), hover underline draw, gallery hover zoom (1.03) and
pink duotone flash. Everything disabled under `prefers-reduced-motion: reduce`.

**Imagery rules:**

- Use only the studio's own material: Instagram posts via `@oh_bro.vi` (36 curated assets),
  DIKIDI interior photos and specialist avatars. No stock photos of people, no hotlinked
  Instagram CDN, no AI-generated faces. B&W treatment is a CSS filter, not a claim.
- Gallery/portfolio captions exist only when they come from the real post caption; do not
  invent before/after claims.
- Specialist cards use their real DIKIDI avatars (Ксюша has no avatar — use a typographic
  initial tile, not a fake portrait).
- Empty/awkward asset slots get typographic or rule-based compositions, never filler stock.

**Accessibility:** semantic landmarks, one `h1`, visible pink focus ring (`outline: 2px solid
var(--pink)`, offset 3px), WCAG AA contrast on every surface (hot pink on black is only for
large text/graphics, never body copy), keyboard-operable menu and lightbox, real alt text,
`aria-live` for language menu, reduced motion respected.

**What not to do:** no Tailwind, no UI kit, no icon library, no carousel library, no gradients,
no glassmorphism, no rounded cards with drop shadows, no cookie banner (no cookies), no
stock-photo collages of anonymous models presented as the team, no invented prices/reviews.

## Deliverable map (who writes what)

| Area                              | Owner                     |
| --------------------------------- | ------------------------- |
| `src/styles/**` (tokens, CSS)     | designer                  |
| `src/components/ui/**` primitives | designer                  |
| `public/brand/**`, `public/og/**` | designer                  |
| `docs/design/**`                  | designer                  |
| `messages/{be,en}.json`           | content                   |
| `src/content/locales/**`          | content                   |
| `docs/content/**`, i18n checks    | content                   |
| `src/components/sections/**`      | sections-dev              |
| `src/components/layout/**`, pages | pages-dev                 |
| `messages/ru.json`, RU content    | Lead                      |
| images in `public/images/**`      | Lead (processed from raw) |
| README, AGENTS, specs, ops        | Lead                      |
