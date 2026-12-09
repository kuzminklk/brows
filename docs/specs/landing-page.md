# Landing page

Status: implemented (v1)
Owner: Lead
Related: [i18n](i18n.md) | [site structure](site-structure.md) | [accessibility](accessibility.md) | [design brief](../design/brief.md)

## Problem

A small beauty studio in Волковыск needs a credible, fast and beautiful web presence that turns
local search and Instagram traffic into DIKIDI bookings. Visitors must understand in one scroll
what the studio does, how much it costs, who works there, what the work looks like, and how to
book — in the language they choose.

## Behaviour

1. `/` redirects to `/ru` (default locale). The page is available at `/ru`, `/be` and `/en`;
   unknown locale segments return the localized 404.
2. The page is one vertical editorial narrative:
   `hero → marquee → manifesto (pink) → about → services → team → gallery → reviews → instagram → booking → footer`.
3. The header exposes the wordmark, anchor navigation (Студия, Услуги, Мастера, Работы, Отзывы,
   Контакты), the RU/BE/EN switcher, a DIKIDI booking CTA and an accessible mobile menu. The
   header is transparent over the hero and solid ink after scrolling.
4. The hero is a black chapter with an oversized display statement («ОХ, КАКАЯ КРАСОТА.»), a
   pink italic accent, a short intro, the 5.0/28 DIKIDI rating, address and daily hours rails,
   two CTAs and an asymmetric black-and-white photo collage. The only `h1` on the page lives
   here.
5. The marquee is a CSS-only running strip of the studio directions; it is decorative,
   duplicated copy is `aria-hidden`, and it stops under `prefers-reduced-motion`.
6. The manifesto is a full hot-pink chapter with the studio's positioning, two short paragraphs
   and a signature — the only fully pink surface on the page.
7. About is a paper chapter with the studio story, three facts (5 masters, 29 services, 5.0
   rating) and a real studio photograph with a caption.
8. Services is the full public catalogue: 29 services in five categories (Брови, Ресницы,
   Ногти, Педикюр, Стрижки), each row showing duration, price, "от" semantics, optional public
   description and featured “Хит” tags. Category navigation is keyboard-operable. A closing note
   sends guests to DIKIDI for permanent makeup, tattoos, haircuts and offline training, which
   have no public prices.
9. Team shows the five real specialists with their DIKIDI roles, ratings and review counts; four
   use their real avatars, Ксюша uses a typographic initial tile (no fake portrait).
10. Gallery shows 12 curated real works with tag filters, black-and-white imagery, a
    keyboard-accessible lightbox, captions, captured like counts and real Instagram permalinks.
11. Reviews shows the DIKIDI aggregate (5.0 / 28 ratings) and both public review texts verbatim
    with author, date, rating and service; there is no invented testimonial.
12. Instagram shows the profile counters (2 643 followers / 176 posts) and 8 real posts with
    captions, likes and permalinks.
13. Booking is the conversion chapter: address, phone, daily hours, Instagram, DIKIDI, route
    link, a booking CTA, a call CTA and a note that booking is handled by DIKIDI and the site
    stores no personal data.
14. The footer repeats navigation/contacts/locales/privacy, credits Digital Belarus and links to
    the studio's social profiles. A sticky booking pill is available on mobile.
15. Privacy and 404 pages exist in all locales.

## Content

All interface copy is in `messages/{ru,be,en}.json`; all domain data (services, specialists,
reviews, gallery, Instagram) is in `src/content/**` with per-locale overrides. The studio's public
facts are snapshotted in [`docs/content/sources.md`](../content/sources.md).

## Acceptance criteria

- [x] `/ru`, `/be`, `/en` render the full page server-side with no hydration errors.
- [x] The page has exactly one `h1`; every section has an `aria-labelledby` heading.
- [x] All 29 services render with the correct price/“от” semantics and duration.
- [x] All external links (DIKIDI, Instagram, maps, phone) are correct; new tabs use
      `rel="noopener noreferrer"`.
- [x] The gallery filter + lightbox are keyboard operable and close on Escape.
- [x] No cookie banner, analytics or third-party request exists.
- [x] `pnpm check` (typecheck, lint, i18n parity, content tests, unit tests) passes.
- [x] `pnpm build` pre-renders all three locales.
- [x] Production deploys to Vercel and returns HTTP 200 for `/ru`, `/be`, `/en`.
