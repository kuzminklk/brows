# 0003 — Message catalogues for UI copy, content modules for domain data

Status: accepted
Date: 2026-12-10

## Context

The site has two kinds of translatable text:

1. **interface and editorial copy** — navigation, buttons, headings, intros, legal text. It is
   keyed, reused across components and must be easy to audit for parity.
2. **domain data** — 29 priced services, 5 specialists, 2 public reviews, 12 gallery works,
   8 Instagram posts. It has structure (price, duration, rating, image, permalink) and is
   consumed as arrays/objects.

Putting everything into `messages/*.json` would force prices, durations and image paths into
translation files and make the data hard to type. Putting everything into content modules would
hide UI strings from the parity checker.

## Decision

Split by nature of the text:

- **UI copy → `messages/{ru,be,en}.json`** via next-intl. Russian is the source catalogue; BE/EN
  mirror the key tree exactly (enforced by `scripts/check-i18n.mjs`).
- **Domain data → `src/content/*.ts`** with Russian seeds and typed shapes in
  `src/content/types.ts`; per-locale overrides live in `src/content/locales/{be,en}.ts` and are
  merged by the getters in `src/content/index.ts`.
- Components never read raw seeds directly where a locale is involved; they call
  `getServices(locale)`, `getSpecialists(locale)`, `getReviews(locale)`, `getGallery(locale)`,
  `getInstagramPosts(locale)`.
- Prices, durations, ratings, URLs and file paths are language-independent and stored once.

## Consequences

- The parity checker only validates UI copy; `tests/content.test.ts` validates that BE/EN
  overrides cover every visible RU field and that counts/prices match the source snapshot.
- Adding a service means editing `services.ts` and both locale override files; the test fails
  until all three are updated (deliberate).
- Arrays are translated as values, not as message keys, so pluralisation inside data (e.g.
  “29 услуг”) must be handled through messages where the sentence is user-facing.
- The Russian catalogue remains the single editorial source; translators never edit structure.

## Related

- [0004 — No runtime dependencies](0004-no-runtime-dependencies.md)
- [`docs/content/translation-notes.md`](../content/translation-notes.md)
