# Site structure and routing

Status: implemented (2026-12-10). Owner: pages-dev. Related:
[design brief](../design/brief.md), [accessibility spec](accessibility.md),
[content sources](../content/sources.md), ADRs in [`docs/decisions`](../decisions).

## 1. Overview

«Ох Брови» is a **statically rendered** trilingual site: one editorial home page per
locale, one privacy page per locale and a localized 404. There is no backend, no form
payload, no database, no cookie and no analytics. Every conversion action is an external
link to the studio's public DIKIDI profile, `tel:` dialer, Instagram profile or map.

| Concern          | Decision                                                                    |
| ---------------- | --------------------------------------------------------------------------- |
| Framework        | Next.js 16 App Router, React 19, TypeScript strict                          |
| Routing          | `next-intl` 4, `localePrefix: 'always'`, no locale cookie                   |
| Locales          | `ru` (default, `/` redirects here), `be`, `en`                              |
| Rendering        | `generateStaticParams` for both pages in all three locales                  |
| Layout           | one root layout at `src/app/[locale]/layout.tsx` (fonts + shell + intl)     |
| Canonical origin | `NEXT_PUBLIC_SITE_URL`, fallback `https://oh-brovi.vercel.app` (`site.url`) |
| Content          | `messages/{ru,be,en}.json` for UI copy, `src/content/**` for studio data    |

## 2. Routes

| Route                   | File                                          | Status | Rendering | Notes                                                                                                 |
| ----------------------- | --------------------------------------------- | ------ | --------- | ----------------------------------------------------------------------------------------------------- |
| `/`                     | `src/proxy.ts` (next-intl `createMiddleware`) | TODO   | redirect  | Accept-Language → `/ru`, `/be` or `/en`; `src/proxy.ts` is **not written yet**, so `/` currently 404s |
| `/{locale}`             | `src/app/[locale]/page.tsx`                   | 200    | static    | One-page home; chapters listed in §4                                                                  |
| `/{locale}/privacy`     | `src/app/[locale]/privacy/page.tsx`           | 200    | static    | Privacy policy, `privacy.*` messages                                                                  |
| `/{locale}/[...rest]`   | `src/app/[locale]/[...rest]/page.tsx`         | 404    | dynamic   | Calls `notFound()` — localized 404 boundary                                                           |
| `/{locale}/not-found`   | `src/app/[locale]/not-found.tsx`              | 404    | boundary  | Renders `NotFoundContent` in the site shell                                                           |
| `/sitemap.xml`          | `src/app/sitemap.ts`                          | 200    | static    | All locales + privacy, `hreflang` alternates                                                          |
| `/robots.txt`           | `src/app/robots.ts`                           | 200    | static    | Allow all + sitemap URL                                                                               |
| `/manifest.webmanifest` | `src/app/manifest.ts`                         | 200    | static    | PWA metadata, brand icons, `start_url: /ru`                                                           |

Not-found behavior:

- `/ru/anything/deeper` and every other unknown path **inside a valid locale** matches
  the catch-all, calls `notFound()` and returns HTTP **404** with the localized page
  inside the normal header/footer shell, plus `<meta name="robots" content="noindex">`.
- A first segment that is not a locale (for example `/de`) fails locale validation in the
  root layout and falls back to the framework default 404 document. This is acceptable:
  no locale-prefixed content exists for it and there is nothing to localize.
- **Known upstream limitation (Next.js 16.4.6).** `notFound()` from a matched route only
  produces the 404 UI on the client: the server sends the correct 404 status and
  `noindex`, but the three locale shells (header/footer) are hydrated by React rather than
  server-rendered. Unmatched URLs render the root `_not-found` instead. This is tracked
  upstream in [vercel/next.js#98583](https://github.com/vercel/next.js/pull/98583)
  (open at the time of writing); when it lands, the 404 body will be server-rendered with
  no change needed here. Do not "fix" it by replacing `notFound()` with a rendered 200
  page — the 404 status is the part that matters for crawlers.

## 3. Locale strategy

- Every URL carries the locale (`/ru`, `/be`, `/en`); the language lives in the URL, never
  in a cookie or `localStorage` (privacy statement §2 of the site itself).
- `<html lang>` is the active locale; the `LocaleSwitcher` links set `lang` and `hreflang`
  to the target locale so screen readers announce the language change.
- Booking, phone, Instagram and map URLs are language-independent and are never localized.
- `metadata.alternates.languages` lists all three locales **plus `x-default` → `/ru`** for
  every page; the sitemap mirrors the same alternates as absolute URLs.

## 4. Home composition

One `<main id="main">`; chapters are composed in this fixed order. Each chapter is a
server component that owns its own copy and data; pages-dev owns only the composition,
the shell and the anchors.

| #   | Component           | Anchor id   | Owns `h1` | Surface (per chapter)      |
| --- | ------------------- | ----------- | --------- | -------------------------- |
| —   | Header (shell)      | `#top`      | no        | ink + hairline, sticky     |
| 1   | `Hero`              | `top`       | **yes**   | ink                        |
| 2   | `Marquee`           | —           | no        | ink strip                  |
| 3   | `Manifesto`         | `manifesto` | no        | hot pink statement chapter |
| 4   | `About`             | `about`     | no        | paper                      |
| 5   | `Services`          | `services`  | no        | paper                      |
| 6   | `Team`              | `team`      | no        | blush                      |
| 7   | `Gallery`           | `works`     | no        | ink                        |
| 8   | `Reviews`           | `reviews`   | no        | paper                      |
| 9   | `InstagramFeed`     | `instagram` | no        | blush                      |
| 10  | `Booking`           | `contacts`  | no        | ink                        |
| —   | Footer (shell)      | —           | no        | ink, contentinfo           |
| —   | Sticky booking pill | —           | no        | fixed, mobile only         |

The page also renders the localized `BeautySalon` JSON-LD block once, after `<main>`.

## 5. Site header (`src/components/layout/SiteHeader.tsx`)

- Sticky (`position: sticky; top: 0`) ink surface, bottom hairline, height
  `min-height: var(--header-height)`; `--header-height` is also part of
  `--scroll-offset`, so anchored chapters are never hidden under the header.
- **Wordmark** — the design-system `Wordmark` lockup (pixel-heart mark + `ОХ БРОВИ`),
  inside a `next-intl` `Link` to `/{locale}#top`.
- **Anchor nav** — six chapters from `src/lib/nav.ts`:
  `Студия → #about`, `Услуги → #services`, `Мастера → #team`, `Работы → #works`,
  `Отзывы → #reviews`, `Контакты → #contacts` (labels from `messages.nav.*`).
  Links are `Link` + `{pathname: '/', hash}`, so they also work from the privacy page.
- **Locale switcher** — RU / BE / EN links; see §8.
- **Booking CTA** — `nav.book` → `salon.dikidiUrl`, `target="_blank"`,
  `rel="noopener noreferrer"`, new-tab hint announced to screen readers.
- **Mobile menu** — below the desktop breakpoint (`64rem`) the nav, locale switcher and
  CTA collapse into `MobileMenu`; behaviour in [accessibility.md](accessibility.md) §6.2.

## 6. Sticky booking pill (`StickyBookPill.tsx`)

- Fixed above the bottom safe area, mobile only (`display: none` from `48rem` up and in
  print), container max width `26rem`, `--radius-pill` reserved by the design tokens.
- Two controls: `common.bookOnline` → DIKIDI (external, new tab) and `common.call` →
  `tel:+375298722965`. It duplicates the header CTA deliberately for thumb reach.
- It is a server component — no scroll listener, no animation, so it is safe with
  `prefers-reduced-motion`.

## 7. Footer (`src/components/layout/SiteFooter.tsx`)

Four editorial columns plus a hairline bottom bar:

1. **Brand** — wordmark, `footer.tagline`, `footer.sourceNote`.
2. **Navigation** — same six anchors (`a11y.footerNav` landmark label) from `nav.*`.
3. **Contacts** — `<dl>` built from localized `booking.*` labels and
   `src/content/salon.ts` values: address → map (external), phone (`tel:`), hours,
   Instagram (external), DIKIDI (external). External values carry a visually hidden
   new-tab hint; the map is the only address target.
4. **Social** — Instagram, DIKIDI and the map route as `.link-arrow` links.
5. **Bottom bar** — `footer.rights` ICU with the current build year,
   privacy link (`footer.privacy`), locale links, `footer.credit` + credit link to
   `https://digital-belarus.vercel.app` (external, new tab).

## 8. Locale switcher

- One client component, three placements: header rail, mobile-menu panel, footer bar.
- Uses `usePathname()` from `@/i18n/navigation` (path without locale prefix) so the
  visitor stays on the same route; the current `window.location.hash` is kept, so a
  visitor reading `#services` switches language to the same chapter.
- Visible labels are the short codes `RU / BE / EN` (decorative Latin, allowed exception);
  inactive links get the localized `a11y.langSwitchTo` accessible name and the active one
  has `aria-current="true"`, `lang` and `hreflang` on every link.

## 9. Privacy page

- Route `/{locale}/privacy`, statically generated for all three locales.
- Content: `privacy.title`, `privacy.updated`, `privacy.intro`, six sections
  `s1…s6` (`sNTitle` + `sNText`), a direct-contact aside (`privacy.contact`) with phone
  and Instagram, and `privacy.backHome` back to `/{locale}`.
- Metadata: page title from `privacy.title` (layout template appends `— Ох Брови`),
  description from `privacy.intro`, canonical `/{locale}/privacy`, localized hreflang
  alternates, locale OG image.
- One `h1`; each section is an `h2`; `<aside>` labelled by `privacy.contact`.

## 10. Metadata and SEO

- Root layout (`generateMetadata`): `metadataBase = site.url`, title template
  `%s — Ох Брови`, home title/description from `meta.*`, `applicationName`,
  `formatDetection` off, Apple web-app metadata, favicon/PNG/apple icons from
  `public/brand/**`, Open Graph (`website`, site name, locale + alternates, 1200×630
  locale card `/og/og-{locale}.jpg`, `meta.ogAlt`) and Twitter
  `summary_large_image`. (`manifest` is linked automatically by Next from
  `src/app/manifest.ts`.)
- Every page exports localized metadata and includes canonical + hreflang alternates
  (`ru`, `be`, `en`, `x-default`). Helpers live in `src/lib/seo.ts`.
- **JSON-LD** (`src/lib/jsonld.ts`, rendered once on the home page): `BeautySalon`
  with `@id`, name + alternate name, localized `url`, localized description,
  `image`, `telephone`, `priceRange: BYN`, `currenciesAccepted: BYN`, postal address
  (ул. Советская, 3 / Волковыск / BY), geo `53.163649, 24.462751`, opening hours
  Mo–Su 10:00–21:00, `aggregateRating` 5.0 / 28 from DIKIDI, `sameAs` Instagram +
  DIKIDI, `hasMap`, `areaServed`. **Every value comes from `src/content/salon.ts`** —
  never invent facts by hand in this file.
- `sitemap.xml` lists the home and privacy page for each locale with `hreflang`
  alternates; `lastmod` is the public content snapshot date (2026-12-10).
- `robots.txt` allows everything and points at the sitemap.
- External page metadata never changes; no analytics, pixel or third-party script.

## 11. External links

- Every off-site destination uses `externalLinkAttributes` (`src/lib/nav.ts`):
  `target="_blank"` + `rel="noopener noreferrer"`.
- Phone actions use `tel:` links and stay in the same tab; they never get `target`.
- Booking/phone/Instagram/map URLs come from `src/content/salon.ts` and are
  language-independent.

## 12. No-JS and static rendering

- The entire page, privacy page and 404 are meaningful without client JavaScript;
  interactive extras (mobile menu, lightbox, gallery filters) are progressive
  enhancements in client components.
- No cookies, no `localStorage`, no personal data. Language stays in the URL.

## 13. Acceptance checklist

- [ ] `/ru`, `/be`, `/en` return 200 and contain one `h1` each.
- [ ] `/{locale}/privacy` returns 200 in all locales, with localized metadata.
- [ ] Unknown in-locale path returns 404 with the localized 404 in the site shell.
- [ ] Canonical + `ru`/`be`/`en`/`x-default` hreflang on home and privacy.
- [ ] `BeautySalon` JSON-LD present exactly once on the home page, valid JSON,
      matching `src/content/salon.ts`.
- [ ] `sitemap.xml` has 6 URLs with alternates; `robots.txt` points at it;
      manifest returns valid JSON.
- [ ] Header anchors resolve to `#top`, `#about`, `#services`, `#team`, `#works`,
      `#reviews`, `#contacts`; anchored sections stop below the sticky header.
- [ ] Every booking/Instagram/map link opens in a new tab with `noopener noreferrer`;
      every phone link uses `tel:`.
- [ ] Locale switch keeps the route and the current hash.
- [ ] Mobile pill is visible below `48rem` and hidden above it.
