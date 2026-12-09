# 0002 — Black + hot-pink editorial design system

- **Status:** Accepted
- **Date:** 2026-12-10
- **Owners:** designer (implementation), Lead (art direction, product)
- **Follows:** 0001 — Next.js App Router + next-intl scaffold (pages-dev)
- **Supersedes:** none

## Context

«Ох Брови» is a trilingual (ru / be / en) one-page site for a real beauty studio in Волковыск,
Belarus. It is statically rendered on Vercel, has no backend, no forms, no analytics and no
cookies; every conversion action is an external link (DIKIDI booking, phone, Instagram). The
brief fixes an editorial direction borrowed from the “Fearless Beauty” Behance reference:
oversized grotesque display type, black-and-white photography, hard crops, hairlines, chapter
numbers, asymmetry — retuned from the reference's black/red to the studio's own **black +
hot pink**.

The build has to be delivered by several parallel agents with one shared workspace, hand-written
CSS Modules and a deliberately small dependency set: no Tailwind, no UI kit, no icon, animation
or carousel libraries. The art direction needed a concrete, enforceable implementation contract
before sections and pages could be written, or the page would drift into one-off styles.

Two brand inputs came out of the source research and had to be honoured:

1. the studio's DIKIDI accent colour is exactly `#f92385` (hot magenta pink) — the pink is the
   studio's real colour, not a designer's pastel;
2. the studio's real avatar is a **chunky pixel heart** on a hot-pink square, accompanied by
   pixel lettering «СТУДИЯ «ОХ БРОВИ»». The heart is instantly recognisable and must survive as
   the brand motif; the pixel lettering does not scale or read well and must not be recreated.

## Decision

1. **A token layer is the single source of visual truth** (`src/styles/tokens.css`): palette
   (`--ink #0a0a0b`, `--paper #f5f0ea`, `--blush #ffd7e6`, `--pink #f92385`, `--off-white`),
   fluid type scale, leading/tracking, spacing scale, 12-column layout and section rhythm,
   0–2px radii, hairlines, motion tokens, z-layers and focus ring. Components reference tokens;
   literal colours/sizes/durations are forbidden outside the token file.

2. **Surfaces are semantic scopes, not decorations.** `.on-ink`, `.on-paper`, `.on-blush` and
   `.on-pink` each redefine `--surface-bg`, `--surface-fg`, `--fg-strong`, `--fg-muted`,
   `--hairline(-strong)`, `--accent-display`, `--accent-text` and `--focus-color`. This makes
   WCAG AA encoding structural: on ink and paper the accent is pink, on blush and the pink
   chapter it automatically falls back to ink because pink cannot clear contrast there
   (2.87:1 on blush). Small accent text uses `--accent-text`; large display accents use
   `--accent-display`. Exactly one full-pink statement chapter (manifesto), one reserved pink
   duotone photograph per page.

3. **Typography is wired once, by the layout, through `next/font`:** Inter Tight (display,
   uppercase, `-0.045em`, leading 0.88), Manrope (body/UI) and Cormorant Garamond italic
   (1–3 accent words per page). CSS receives them as `--font-display/body/accent` and always
   appends documented fallback stacks. No component imports fonts; no runtime font requests.

4. **Styling = global helper classes + CSS Modules.** `components.css` ships the reusable
   vocabulary (`.container`, `.section`, `.label`, `.rule`, `.btn*`, `.link-arrow`, `.marquee*`,
   `.photo-bw`, `.duotone-pink`, `.sr-only`, `.skip-link`); each section owns a CSS Module next
   to it. Globals never grow section-specific classes; sections never re-implement the
   vocabulary. This keeps Tailwind-class utility sprawl out without a runtime.

5. **A small, typed UI primitive set** (`src/components/ui`): `SectionHeading`, `Reveal`,
   `Marquee`, `Lightbox`, `Rule`/`PinkRule`, `DecorativeRule`, `Wordmark`, `PixelHeart` and a
   `cx` helper. All user-facing strings arrive as props from `messages/`. `Lightbox` is
   deliberately **controlled**: the gallery section owns the open index and the component owns
   dialog semantics, keyboard handling, focus trap/restore and scroll lock, so the risky
   accessibility logic is implemented once.

6. **Pixel-heart mark derived, not copied.** The real avatar heart was measured from the
   reference raster (`public/images/brand/studio-logo.jpg`), reduced to an **11 × 10 pixel
   grid** and redrawn as crisp vector geometry (`public/brand/mark.svg`,
   `src/components/ui/PixelHeart.tsx`, mirrored in the asset generator). It is used as the
   favicon/app-icon motif, in the optional `Wordmark` lockup, in the OG covers and in the
   `DecorativeRule` divider. The raster avatar itself is reference-only; the pixel lettering is
   not recreated. The on-site wordmark is type: Inter Tight 800 uppercase «ОХ БРОВИ» in
   `currentColor`.

7. **Brand raster assets are generated, then committed.** `scripts/generate-brand-assets.mjs`
   (sharp, already a dependency) renders apple/PWA icons from the heart geometry and 1200×630
   per-locale OG covers with black/pink identity and the localized `site.tagline` (fallbacks
   documented for catalogues that are not written yet). Outputs are committed so the runtime
   stays static and no build-time font/network dependency is introduced; the generator is
   re-run only when brand or OG copy changes.

8. **Motion is a tokenised, opt-out layer.** `Reveal` (opacity + 16px, once, below-the-fold
   only to protect LCP), a CSS-only marquee, hover/focus micro-feedback and a 220ms lightbox
   fade. `prefers-reduced-motion: reduce` is handled globally in `base.css` plus per-component
   behaviour; no animation library exists.

## Alternatives considered

| Alternative                                                      | Why rejected                                                                                                                                                                                                 |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tailwind CSS + a component kit (e.g. shadcn/ui)                  | Dependency and build weight; default look is generic SaaS. The site is a single editorial page where the design **is** the product.                                                                          |
| Copy the Behance reference literally (black/red)                 | Red is not the studio's colour and reads as warning/error in an editorial context; the brand equity is the DIKIDI pink `#f92385`.                                                                            |
| Generic “beauty pastel” palette (soft pinks, cream, gold)        | Contradicts the reference's fearlessness and the real brand; loses the punk/editorial differentiation that makes the site portfolio-grade.                                                                   |
| Card-based, centred SaaS layout                                  | The brief demands a magazine spread: asymmetry, hard crops, text rails. A card grid would flatten the photography and type.                                                                                  |
| CSS-in-JS / styled-components                                    | Extra runtime dependency and hydration cost for zero benefit on a static page; CSS Modules + custom properties cover everything.                                                                             |
| A runtime icon/illustration library                              | Only a handful of marks are needed (heart, arrows, close, social glyphs); inline SVG and the derived heart keep the look and the bytes controlled.                                                           |
| Tracing the studio's raster logo into the site logo              | Produces muddy edges and reproduces lettering that was never designed to scale; also risks presenting the avatar as a designed brandbook. The derived heart plus a type wordmark is cleaner and more honest. |
| Keeping the whole design system in one global stylesheet         | Single-page site, but sections are built in parallel by different agents; per-section CSS Modules prevent collisions and let the team reason locally, while tokens keep it coherent.                         |
| Shipping generated OG covers via a dynamic `ImageResponse` route | Would add runtime rendering to a static site and duplicate layout work; static, committed JPEGs are cache-friendly and consistent with “no backend”.                                                         |

## Consequences

**Positive**

- One small dependency-free styling system that the parallel frontend work can target; the
  contract is short enough to fit in a message, which is exactly what unblocked the team.
- Accessibility is encoded in tokens (per-surface accent/focus colours) instead of being
  reviewed after the fact; AA contrast reasoning is documented in
  [visual-language.md](../design/visual-language.md).
- Consistent editorial identity across sections, OG/social assets and favicons, including the
  real pixel-heart brand equity.
- Static, cache-friendly output: local fonts, local images, committed brand rasters, no
  runtime libs beyond Next/React/next-intl/sharp.

**Trade-offs / costs**

- The design system is bespoke and must be maintained; new visual patterns should extend tokens
  and documented helpers, not introduce one-offs. Review discipline is required.
- `color-mix()` and modern CSS (custom properties, `clamp`, `svh`, `:focus-visible`) set a
  modern-browser baseline; this matches the Next.js 16 target but rules out legacy browsers.
- OG covers must be regenerated (`node scripts/generate-brand-assets.mjs`) when localized
  taglines change; the content hand-off is a known manual step.
- The type wordmark depends on Inter Tight being wired by the layout; if font loading changes,
  `Wordmark` and `public/brand/wordmark.svg` both need re-checking.
- Generated rasters depend on the generating workstation's fonts (DejaVu Sans Condensed is used
  for Cyrillic display type in the covers); the committed outputs are the source of truth and
  the generator documents its font assumptions.

**Follow-ups**

- Re-run the brand generator once be/en copy is final and verify the three OG covers.
- Verify favicons/app icons/OG URLs in production metadata after the first deploy.
- Extend `docs/design/` (this system) rather than adding new visual rules in section code; log
  future visual-direction changes as ADRs.

## References

- [brief.md](../design/brief.md) — binding art direction and reference capture.
- [sources.md](../content/sources.md) — provenance, brand colour, avatar and content rules.
- [visual-language.md](../design/visual-language.md), [typography.md](../design/typography.md),
  [motion.md](../design/motion.md) — the implementation contract this ADR establishes.
- `src/styles/tokens.css`, `src/components/ui/**`, `scripts/generate-brand-assets.mjs`.
