# Motion — restrained editorial movement

Status: implementation contract. Owner: designer. Direction constraints live in
[brief.md](brief.md).

## Principles

Motion is a punctuation mark, not entertainment. It should feel like a printed page being
turned: quick, confident, never bouncy. Only three things move deliberately:

1. content entering the viewport once (`Reveal`);
2. the brand marquee running slowly across a chapter divider;
3. micro-feedback on interactive elements (hover/underline/zoom, focus, lightbox).

No parallax, no scroll-hijacking, no carousels, no spring physics, no animated gradients or
cursor followers. Motion never delays content or blocks interaction.

## Tokens

Defined in `src/styles/tokens.css`; never hardcode durations or easings.

| Token                | Value                            | Use                                            |
| -------------------- | -------------------------------- | ---------------------------------------------- |
| `--duration-fast`    | `120ms`                          | hover/focus colour changes, lightbox fade      |
| `--duration-base`    | `220ms`                          | buttons, links, lightbox controls              |
| `--duration-slow`    | `420ms`                          | larger transforms (reserved)                   |
| `--duration-reveal`  | `700ms`                          | reveal-on-scroll opacity/translate             |
| `--duration-marquee` | `32s`                            | one full marquee loop (component can override) |
| `--ease-out`         | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances, reveals, hover                      |
| `--ease-in-out`      | `cubic-bezier(0.65, 0, 0.35, 1)` | symmetric state changes (reserved)             |
| `--reveal-distance`  | `1rem` (16px)                    | vertical offset before reveal                  |
| `--image-zoom`       | `1.03`                           | gallery hover zoom                             |

## Patterns

**Reveal-on-scroll — `Reveal` (`src/components/ui/Reveal.tsx`).**

- Opacity 0 → 1 plus a 16px rise, `--duration-reveal`, `--ease-out`; optional `delay` for
  staggering a row (`--reveal-delay` custom property).
- Only content that starts **below** the viewport is hidden; anything already visible (hero,
  above-the-fold) renders immediately, so LCP is not affected and there is no flash of hidden
  content.
- The wrapper is a `div` by default; `as="section" | "article" | "figure" | "li"` keeps
  semantics.
- Default reveal happens once. Do not re-hide content on scroll out.
- `prefers-reduced-motion: reduce`: JS skips the observer and renders content visible; the base
  stylesheet additionally forces any hidden reveal state visible.

**Marquee — `Marquee` (`src/components/ui/Marquee.tsx`, CSS in `components.css`).**

- Pure CSS transform loop: two identical groups, `translate3d(-50%)`, linear, infinite;
  speed set via `speedSeconds` (inline `--marquee-duration`), optional `direction="reverse"`.
- The duplicate group is `aria-hidden`; the words are real text and readable once.
- Pauses on `:hover` and `:focus-within`; stops under reduced motion (duplicate group hidden,
  static first group remains).
- Decorative brand strip only (service words / brand words). It is not a content carousel and
  has no controls; the same information is available as normal text elsewhere on the page.
- Performance: content is `width: max-content` with `will-change: transform`; no JS animation
  loop, no scroll listeners.

**Hover and focus.**

- Buttons: background/border/colour transition over `--duration-base` — the pink button inverts
  to ink, the ghost button inverts to the surface foreground.
- Links (`.link-arrow`): hairline colour change plus a 4px arrow shift over
  `--duration-base`/`--ease-out`.
- Gallery tiles: photo zoom to `--image-zoom` (1.03) with overflow hidden; the single reserved
  pink duotone tile may flash to full pink on hover (decorative only, no text contrast
  dependency).
- Focus is not animated away: `:focus-visible` shows the per-surface 2px outline with 3px
  offset.

**Lightbox.**

- Opens with a 220ms opacity fade on a solid ink overlay; image and controls have no entrance
  choreography.
- Content is interactive immediately; Escape/arrow keys respond during the fade.
- Reduced motion removes the fade.

**Skip link.**

- Hidden above the viewport until focused, then slides in over `--duration-fast`; it is the
  first focusable element on every page.

## Reduced motion

`src/styles/base.css` contains the global kill switch:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  [data-reveal-state='hidden'] {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

Plus component-level behaviour: `Reveal` never hides content, the marquee stops and drops its
duplicate group, and the lightbox opens without a fade. **Motion is never required to access
content or operate a control.**

## Accessibility notes

- WCAG 2.2.2 (Pause, Stop, Hide): the only continuous animation is the decorative marquee. It
  is a brand strip whose text is duplicated brand vocabulary, not information; the duplicate is
  hidden from assistive technology, the strip pauses on hover/focus and stops under reduced
  motion, and no content depends on it being read while moving.
- WCAG 2.3.3 (Animation from Interactions): no interaction-triggered motion beyond 1.03 zoom
  and tiny arrow shifts, and all of it is disabled by reduced motion.
- Nothing flashes more than three times per second; the pink duotone flip is a single state
  change.
- Preserve layout while animating — only `opacity` and `transform` (plus colours) animate;
  never animate `width`, `height`, `top` or `filter` on large surfaces.

## Do / Don't

**Do**

- use the motion tokens and the `Reveal`/`Marquee` primitives;
- animate `opacity`/`transform` only, keep durations ≤ 700ms;
- keep parallax, scroll-jacking and video autoplay out of the site;
- test with `prefers-reduced-motion: reduce` on every new interaction.

**Don't**

- don't add animation libraries or JS-driven scroll effects;
- don't animate focus rings, layout, or text size;
- don't hide content until it has animated in (except the below-the-fold reveal above);
- don't loop or pulse anything in the hero;
- don't use motion as the only signal of state — state must also change colour/text/ARIA.
