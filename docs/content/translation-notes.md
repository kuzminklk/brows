# Translation policy and notes

Status: complete for the first build. Owner: content. Snapshot captured 2026-12-10.
Applies to `messages/{be,en}.json`, `src/content/locales/{be,en}.ts` and the translated
copy on `/{locale}`, `/{locale}/privacy` and the localized 404.

Russian is the source of truth: `messages/ru.json` (Lead-owned interface strings) and the
Russian seeds in `src/content/*.ts` (Lead-owned domain data). Belarusian and English are
translations of that source, never the other way round.

## Language policy

- Locales are `ru` (default), `be` and `en`; the language lives in the URL
  (`localePrefix: 'always'`), there is no locale cookie.
- `messages/{be,en}.json` must mirror the Russian key tree **exactly** — same keys, same array
  lengths, same ICU placeholders. `node scripts/check-i18n.mjs` enforces this and
  `tests/i18n.test.ts` repeats the check plus extra quality gates inside `pnpm test`.
- `src/content/locales/{be,en}.ts` must translate every visible content field: service names and
  the five public DIKIDI descriptions, specialist names and roles, review author, text and
  service, all twelve gallery captions and all eight Instagram captions. The site must never
  fall back to a Russian string in `be` or `en`; `tests/content.test.ts` asserts this.
- Russian copy is not "translated" into Belarusian by letter substitution. Belarusian must read
  as native literary Belarusian (be-BY): correct `у`/`ў` alternation, the apostrophe `’`
  (`аб’ём`, `з’явяцца`), Belarusian vocabulary (`вейкі`, `пазногці`, `фарбаванне`,
  `ламінаванне`, `карэкцыя`, `майстар` / `майстры`, `навучанне`, `штодня`) and no
  Russian-only letters (`и`, `щ`, `ъ`).
- English is editorial and confident but never inflated: short declarative sentences, concrete
  nouns, contractions in body copy, no exclamation marks beyond the source's own tone, no
  invented superlatives or outcome claims.

## Register and tone

| Surface                                        | Belarusian                                                                                                         | English                                                                          |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Display headlines (`titleTop` / `titleAccent`) | uppercase, punchy, break the sentence across the two keys; the accent key is the lowercase italic phrase           | same split; the accent is the short italic phrase ("beauty", "you come back to") |
| Manifesto / about prose                        | first person plural «мы», confident and warm, literary but not bookish                                             | first person plural "we", understated wit, magazine cadence                      |
| Buttons and CTAs                               | imperative: «Запісацца», «Пазваніце», «Глядзеце»                                                                   | imperative: "Book", "Call", "See services"                                       |
| Micro-labels (section numbers, rails)          | terse uppercase labels, no full stop                                                                               | terse uppercase labels, no full stop                                             |
| Reviews                                        | faithful translation of the guest's own words, including emoji and tone; never copy-edited into marketing language | same                                                                             |
| Privacy                                        | formal, plain, legally careful; no marketing adjectives                                                            | same                                                                             |
| Accessibility labels                           | literal and unambiguous; screen-reader first                                                                       | literal and unambiguous                                                          |

The art direction is black + hot pink editorial fashion-magazine (see
[../design/brief.md](../design/brief.md)). Copy should feel like a spread, not like a landing
page: fewer adjectives, stronger verbs, deliberate line breaks where the display type sits.

## Numbers, prices and dates

- Prices are numeric **plus BYN** in every locale (`10 BYN`, `ад 50 BYN`, `from 50 BYN`).
  Never invent, round or convert a price. Prices and durations are a 2026-12-10 DIKIDI
  snapshot.
- Decimal separator: comma in `ru`/`be` (`5,0`), dot in `en` (`5.0`). Percentages, ratings and
  counters come from the data layer and are formatted with `Intl.NumberFormat`; do not bake
  digits into copy except the factual sentences listed below.
- Fact-bearing copy that must stay consistent with `src/content/salon.ts`: hero lead (five
  masters, 29 services, 5.0 on DIKIDI), hero rating label (28 ratings), about fact labels,
  service-category counts, team/reviews/Instagram counters, footer source note, and the privacy
  "updated" date. `tests/i18n.test.ts` asserts the numbers and the address/hours/handle survive
  in all three locales.
- Dates: `ru` 10 декабря 2026 · `be` 10 снежня 2026 · `en` 10 December 2026. Review dates are
  rendered by `Intl.DateTimeFormat` (`ru-BY`, `be-BY`, `en-GB`), never translated by hand.

## What stays untranslated

- The Latin platform and brand tokens: `DIKIDI`, `Instagram`, `Direct`, `localStorage`, `IP`,
  `Cookies` (as a technical term), `BYN`, `@oh_bro.vi`, `Digital Belarus`.
- The Cyrillic wordmark **«Ох Брови»** in `ru` and `be` (and inside the `en` `<title>`/metadata
  only where the wordmark itself appears; English prose uses **Oh Brovi**).
- Master and reviewer names keep the spelling table below — a name is a proper noun, not a
  translation unit.
- Durations and prices are data, not copy.
- The Belarusian and Russian names of the city and street are locale-specific, not
  translations of each other: `Волковыск / ул. Советская` (ru), `Ваўкавыск / вул. Савецкая`
  (be), `Volkovysk / Sovetskaya` (en). The English forms are the conventional, map-friendly
  English spellings used by local listings; the address and map link stay language-independent.

## Master and reviewer name spellings

| Russian (source)     | Belarusian | English   |
| -------------------- | ---------- | --------- |
| Ксюша                | Ксюша      | Ksyusha   |
| Людмила              | Людміла    | Liudmila  |
| Маргарита            | Маргарыта  | Margarita |
| Оксана               | Аксана     | Oksana    |
| Ольга                | Вольга     | Olga      |
| Екатерина (reviewer) | Кацярына   | Ekaterina |
| Natasha (reviewer)   | Natasha    | Natasha   |

`Natasha` is the reviewer's own Latin spelling and stays identical in every locale.

## Service terminology

The full RU / BE / EN table lives in [glossary.md](glossary.md). Quick rules:

- `ламинирование` → `ламінаванне` / "lamination"; `ламимейкер` → `ламімейкер` /
  "lash lamination specialist".
- `окрашивание` → `фарбаванне` / "tint" (brows, lashes) or "colour" (hair).
- `перманентный макияж` → `перманентны макіяж` / "permanent makeup"; the short marquee word is
  `Перманент` / "Permanent".
- `мастер` in the team chapter → `майстар` / "master" (the studio's own word for its artists);
  individual roles use the craft terms (`бровіст` / "brow artist", `майстар ногцевага
сэрвісу` / "nail artist", `парыкмахер` / "hairdresser").
- Service names from DIKIDI are descriptive, not poetic: translate what is done, keep the
  fixture names transliterated (`«Лапочка»` → `«Лапачка»` / "Lapochka"; `Лами` → `Ламі` /
  "Lami").

## ICU and pluralisation

- Keep every ICU placeholder and keep the same placeholder names as the Russian source
  (`{count}`, `{name}`, `{role}`, `{title}`, `{caption}`, `{current}`, `{total}`, `{date}`,
  `{year}`, `{language}`).
- `team.reviews` is the one pluralized message. Components pass
  `t('reviews', {count: specialist.reviewCount})`; never append the number to the label.
  Required CLDR categories: `be` one/few/many/other, `en` one/other. `tests/i18n.test.ts`
  checks that the branches required by the locale's own `Intl.PluralRules` exist.
- `common.reviewsCount` is a flat label (`оценок` / `ацэнак` / "ratings") used where no count
  parameter is passed. Do not convert it to a plural without changing the component contract.

## Process for future copy changes

1. Change the Russian source first: `messages/ru.json` or the RU seed. Only the Lead edits
   these files; content proposes factual or style corrections instead of editing them.
2. Mirror the change in `messages/be.json` and `messages/en.json` in the same pass: same key,
   same array length, same ICU placeholders.
3. Update `src/content/locales/{be,en}.ts` whenever a translated content field changes — a new
   service, master, review, gallery item or Instagram caption needs an entry in both locales.
4. Run the gates: `node scripts/check-i18n.mjs`, then
   `pnpm exec vitest run tests/i18n.test.ts tests/content.test.ts`, then
   `pnpm exec tsc --noEmit`.
5. If a new term appears, add it to [glossary.md](glossary.md) before translating it again.
6. Never machine-translate unreviewed copy, never invent a price, review, biography or claim,
   and never "improve" a guest's review in translation.

## Known constraints

- The site is statically rendered with no locale cookie, so all locale switching is link-based
  and every catalogue must be complete at build time.
- The RU catalogue is the only source of factual numbers; if the Lead updates the DIKIDI or
  Instagram snapshot, both the numbers in the catalogues and the fact assertions in
  `tests/i18n.test.ts` / `tests/content.test.ts` must be updated in the same change.
- Image credits and the asset ↔ post mapping are maintained in
  [image-credits.md](image-credits.md); content tests check that gallery/Instagram/seeds and the
  credits table agree.
