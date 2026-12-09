# Accessibility

Status: implemented (2026-12-10). Owner: pages-dev (shell/pages/SEO) with the design
system owner (`src/styles`, `src/components/ui`) and sections owner
(`src/components/sections`). Target: **WCAG 2.2 AA**.

Related: [site structure](site-structure.md), [design brief](../design/brief.md).

## 1. Landmarks and document structure

| Region          | Element                                                      | Accessible name                    |
| --------------- | ------------------------------------------------------------ | ---------------------------------- |
| Header          | `<header>` → `<nav>`                                         | `a11y.nav` ("Основная навигация")  |
| Main            | `<main id="main">`                                           | — (skip-link target)               |
| Chapters        | `<section aria-labelledby="…">` (10 sections, order in spec) | each chapter's own display heading |
| Footer          | `<footer>` → `<nav>`                                         | `a11y.footerNav`                   |
| Language switch | `<nav>` in header / mobile menu / footer                     | `a11y.language` ("Сменить язык")   |
| Footer contacts | `<dl>` with `<dt>/<dd>` pairs                                | column label `footer.contactTitle` |
| Privacy aside   | `<aside aria-label="…">`                                     | `privacy.contact`                  |

- There is **one root `<main id="main">`** per page: the home page composes it in
  `src/app/[locale]/page.tsx`, the privacy page and the localized 404 render their own.
- `<html lang>` is always the active locale (`ru`, `be`, `en`), so `hyphens: auto` and
  screen readers use the right language. Locale links carry `lang` + `hreflang` for the
  target language.
- Header, footer and the mobile booking pill live in the shared layout, so every route
  has the same landmarks and navigation model.

## 2. Headings and reading order

- Exactly **one `<h1>` per page**: Hero (`#hero-title`, home), `privacy.title` (privacy),
  `notFound.titleTop` (404).
- Chapters start at `<h2>` (hero owns the only `h1`); cards inside chapters use `<h3>`.
- Footer column titles are paragraphs with the `.label` class, not headings, so they do
  not pollute the outline.
- DOM order equals visual order on every breakpoint (single column on mobile; the
  editorial grid only reorders columns visually where reading order is preserved).

## 3. Skip link

`<a class="skip-link" href="#main">` is the first focusable element in `<body>` and is
rendered by the locale layout (`a11y.skip`). It is visible on focus (top-left, pink on
ink) and must never be removed. It moves focus to the start of the page content,
bypassing the header navigation.

## 4. Focus visibility

- Global focus ring: `outline: var(--focus-width) solid var(--focus-color)` with
  `outline-offset: var(--focus-offset)`; `--focus-color` is pink on ink, ink on light
  surfaces (AA-safe per surface).
- `:focus:not(:focus-visible)` removes the ring for pointer interaction only; keyboard
  focus is always visible.
- Interactive components use `:focus-visible` for the same hover affordances
  (underlines, colour change) so keyboard users never lose the current position.
- No element uses `outline: none` without an equally visible replacement.

## 5. Touch targets and layout

- Menu trigger is a 44×44 px target; the sticky pill controls are at least 44 px tall;
  `.btn` has `min-height: 3rem`.
- Content reflows to 320 px without horizontal scrolling (`overflow-x: clip` on `body`
  guards against accidental overflow) and survives 200 % text zoom.
- Anchored sections stop below the sticky header thanks to
  `html { scroll-padding-top: var(--scroll-offset) }` in `base.css`
  (`--scroll-offset = --header-height + --space-3`). Do not re-declare this offset in a
  section.

## 6. Keyboard contracts

### 6.1 Header navigation

Plain links (native tab order) to `#about`, `#services`, `#team`, `#works`, `#reviews`,
`#contacts`; the wordmark links to `#top`. They work from every route because they are
`next-intl` links with a hash (privacy → home → chapter).

### 6.2 Mobile menu (`MobileMenu.tsx`)

- Trigger: `<button type="button">` in the sticky header with
  `aria-expanded={open}` and `aria-controls="site-menu"`, accessible name from
  `a11y.menuOpen` / `a11y.menuClose`.
- Open: focus moves to the first link in the panel; body scrolling is locked.
- `Tab` / `Shift+Tab`: focus is trapped inside the panel (first ⇄ last control).
- `Escape`: closes the menu and returns focus to the trigger.
- Choosing a link closes the menu; resizing above the desktop breakpoint
  (`64rem`) closes it too and releases the scroll lock.

### 6.3 Language switcher (`LocaleSwitcher.tsx`)

- Three links, not a custom listbox: native keyboard behaviour is enough.
- The active locale link has `aria-current="true"` and no `aria-label`; inactive links
  announce the localized `a11y.langSwitchTo` name ("Переключить на …") and carry `lang`
  - `hreflang`.
- Switching keeps the current route and the current `#anchor` (state synced from
  `hashchange`), so a keyboard user does not lose their place.

### 6.4 Sticky booking pill

Two native links: booking (opens DIKIDI in a new tab) and phone (`tel:`). It is
`display: none` from `48rem` up and in print, so it never traps a desktop keyboard user.
It does not animate, so it is unaffected by reduced motion.

### 6.5 Gallery (owned by sections-dev / design system)

- Filter controls are real `<button>`s with `aria-pressed`; the lightbox is a modal
  dialog that traps focus, closes on `Escape`, returns focus to the triggering thumbnail,
  and is fully operable with arrows/Home/End. Counter uses `a11y.galleryCounter` via
  `aria-live`.

## 7. Images and media

- Every `next/image` has meaningful alt text when it conveys content; purely decorative
  collage tiles use `alt=""`. Alt text comes from messages/content (`gallery.imageAlt`,
  `team.avatarAlt`, `about.imageCaption`, …), never from hardcoded strings.
- The black-and-white filter is decorative only: it never carries information (no
  before/after claims rely on colour).
- `Wordmark` pixel heart and other decorative SVGs are `aria-hidden="true"` /
  `focusable="false"`.
- The single pink duotone tile is decorative (multiply blend on a real photo), not a
  colour-coded status.

## 8. Motion

- Global `@media (prefers-reduced-motion: reduce)` in `base.css` disables smooth
  scrolling, collapses animation/transition durations and forces reveal-on-scroll
  content visible. The marquee stops and its `aria-hidden` duplicate is hidden.
- The menu sheet skips its entrance animation under the same query.
- No parallax, autoplay video or motion that cannot be disabled.

## 9. Colour and contrast

- Text colours come from surface tokens: `--surface-fg` and `--fg-muted` on ink, paper,
  blush and pink. `--fg-muted` is mixed to stay ≥ 4.5:1 on its own surface.
- Hot pink is used as `--accent-text`/`--accent-display`: pink on ink clears AA for small
  text (≈5.3:1), on paper/blush/pink the accent falls back to ink by design. Hot pink is
  never used for small body copy on light surfaces.
- Buttons pair pink background with ink text (AA), not with white text.
- Focus rings and keyboard affordances use the same surface-aware accent, never colour
  alone to indicate state: `aria-current`, `aria-expanded`, `aria-pressed` carry it too.

## 10. Forms and live regions

The site has **no forms** and stores no data. `aria-live` is used only where content
changes dynamically: the gallery lightbox counter and the filter result count (both in
the sections/ui layer). The mobile menu announces its state through
`aria-expanded`/`aria-controls`, not through a live region.

## 11. Localized 404 and privacy

- The 404 uses `notFound.*` copy, keeps the site shell (header/footer/pill), one `h1` and
  a "back home" link; Next adds `<meta name="robots" content="noindex">` automatically.
- The privacy page has one `h1`, six `h2` sections, a labelled `<aside>` and a
  keyboard-reachable back-home `.btn`.
- Known framework limitation (Next.js 16.4.6): the 404 document is server-rendered blank
  and the localized UI is hydrated by React on the client; HTTP status 404 and `noindex`
  are correct. Tracked upstream in
  [vercel/next.js#98583](https://github.com/vercel/next.js/pull/98583).

## 12. Manual verification checklist

- [ ] Tab from the browser chrome: skip link → wordmark → 6 nav links → locale links →
      booking CTA → menu trigger → main content (one focus stop per control, visible
      pink/ink ring everywhere).
- [ ] Enter/Space activate every button; links follow native semantics.
- [ ] Mobile (≤ 1023 px): open the menu, confirm focus enters it, `Tab` cycles, `Escape`
      closes and focus returns to the trigger; page behind does not scroll.
- [ ] Language switch on `#services` keeps the chapter in all three locales.
- [ ] Screen reader spot-check (NVDA/VoiceOver): header/footer navs are announced with
      their labels; external links announce "opens in a new tab" (`a11y.external`);
      the active locale is announced as current.
- [ ] Zoom 200 % and 320 px viewport: no horizontal scroll, no clipped text, pill and
      header controls remain reachable.
- [ ] `prefers-reduced-motion: reduce`: marquee stopped, reveals visible, no animation.
- [ ] Gallery lightbox: `Escape` closes, focus returns to the thumbnail, arrows move,
      counter changes are announced.
- [ ] Automated checks: `pnpm lint` (includes `jsx-a11y` rules from Next core-web-vitals)
      plus an axe DevTools pass on `/ru`, `/be`, `/en`, `/ru/privacy`, a 404 URL.
