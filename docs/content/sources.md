# Content sources and provenance

Status: complete (snapshot needs client confirmation). Captured 2026-12-10.
Owner: Lead / content.

This document records where every fact on the site comes from, what could not be retrieved and
what the studio still needs to confirm. The site content is a snapshot of public sources, not a
signed-off brand book.

## Capture summary

| Item            | Captured value                                                                                                                                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand           | «Ох Брови» (DIKIDI name `ОХ БРОВИ`; Instagram display name «БРОВИ \| РЕСНИЦЫ \| МАНИКЮР \| ПЕРМАНЕНТ \| ТАТУ \| ВОЛКОВЫСК»; handle `@oh_bro.vi`)                                                                |
| Address         | ул. Советская, 3, Волковыск, Беларусь (DIKIDI: «Советская 3», geo 53.163649, 24.462751)                                                                                                                         |
| Phone           | +375 (29) 872-29-65 (`tel:+375298722965`)                                                                                                                                                                       |
| Opening hours   | every day 10:00–21:00 (DIKIDI schedule MONDAY–SUNDAY)                                                                                                                                                           |
| Rating summary  | 5.0 — 28 ratings, public text reviews: 2 (DIKIDI: Екатерина 5.0 2025-08-22, Natasha 4.0 2025-06-04)                                                                                                             |
| Instagram       | 2 643 followers, 176 posts, bio link `https://dikidi.net/599629`; bio: «Beauty-студия на Советской, 3 / Обучение офлайн / Брови и ресницы / Перманентный макияж / Тату и мини тату / Мужские стрижки / Маникюр» |
| Services        | 29 priced services in 5 DIKIDI categories: Брови (9), Ногти (8), Педикюр (4), Ресницы (7), Стрижки (1)                                                                                                          |
| Specialists     | 5: Ксюша (парикмахер, no rating), Людмила (мастер ногтевого сервиса, 5.0 / 2), Маргарита (бровист, 5.0 / 1), Оксана (ламимейкер, бровист, 5.0 / 8), Ольга (мастер ногтевого сервиса, преподаватель, 5.0 / 10)   |
| Booking         | DIKIDI profile `ox_brovi_599629` — <https://dikidi.net/599629>                                                                                                                                                  |
| Brand colour    | DIKIDI profile accent `#f92385` (hot pink) — the site's core accent                                                                                                                                             |
| Studio photos   | 3 DIKIDI interior photos, profile avatar, 4 specialist avatars                                                                                                                                                  |
| Instagram media | 36 recent posts captured through the Composio MCP aggregation connection (8 photos, 28 reel covers); 23 distinct posts reused across 31 local image files in the site (hero, studio, gallery, Instagram strip)  |

## Sources

### DIKIDI — booking profile (primary source)

- <https://dikidi.net/ru/profile/ox_brovi_599629> (also `/en/`, `/ka/`)
- Provides: the 29-service price catalogue with prices and durations, 5 specialists with roles
  and ratings, rating summary, address, phone, schedule, 3 interior photos, 2 review texts.
- The site links to DIKIDI for booking and deep-links the address/map. No booking form exists
  on the site.
- Price semantics: some services are fixed (“50 BYN”), some “from” (“от 40 BYN”). Store the
  number plus a `priceFrom` flag; render “от” / “from” / “ад” accordingly.

### Instagram — @oh_bro.vi (secondary source, via Composio MCP)

- <https://www.instagram.com/oh_bro.vi/> (captured 2026-12-10 through the Composio
  aggregation connection; public profile data only)
- Provides: display name, bio, followers/posts count, 36 recent posts with captions, likes,
  permalinks and media thumbnails.
- Only the studio's own media is used. Files are downloaded and served locally from
  `public/images/`; never hotlink the Instagram CDN, never embed the Instagram script.
- **Do not invent Instagram content.** Keep the real permalink and like count only for the
  curated posts; if a figure is not captured, omit it rather than guess.

### Directory listings (cross-check only)

- `firmi.by` and `firmap.ru` list an older «ОХ БРОВИ» at Гродно, ул. Щорса 11Б. **Do not use
  the Grodno address.** The current DIKIDI profile, the Instagram bio and the studio's own
  reels all state Волковыск, Советская, 3. The directory listings are stale or refer to a
  different branch.

### Design reference

- Behance, “Fearless Beauty — Salon Website”:
  <https://www.behance.net/gallery/258254595/Fearless-Beauty-Salon-Website>, local capture in
  [`docs/design/reference/fearless-beauty-behance.png`](../design/reference/fearless-beauty-behance.png).
  The visual direction is adapted (black + hot pink, our own copy/images); the site must not
  copy the reference's text or imagery.

## Verified raw facts

### Priced services (29)

| Category | Service                                              | Price  | Duration |
| -------- | ---------------------------------------------------- | ------ | -------- |
| Брови    | Воск одной зоны                                      | 10 BYN | 10 min   |
| Брови    | КОМПЛЕКС «ЛАПОЧКА» с ламинированием бровей           | 55 BYN | 1 h 30 m |
| Брови    | КОМПЛЕКС «ЛАПОЧКА» с окрашиванием бровей             | 50 BYN | 1 h 15 m |
| Брови    | Комплекс Лами (с окрашиванием)                       | от 50  | 1 h 15 m |
| Брови    | Коррекция/прореживание без окрашивания               | 20 BYN | 30 min   |
| Брови    | Лами бровей (без окрашивания)                        | от 45  | 30 min   |
| Брови    | Окрашивание и коррекция бровей                       | от 40  | 1 h 15 m |
| Брови    | Осветление с окрашиванием                            | 40 BYN | 1 h 20 m |
| Брови    | Счастье для бровей                                   | 10 BYN | 15 min   |
| Ногти    | Классический обрезной маникюр без покрытия           | от 35  | 1 h      |
| Ногти    | Комбинированный маникюр с покрытием (длинные)        | от 55  | 2 h      |
| Ногти    | Комбинированный маникюр с покрытием (короткая длина) | от 50  | 2 h      |
| Ногти    | Наращивание ногтей                                   | 70 BYN | 3 h      |
| Ногти    | Ремонт (восстановление параллелей, длины ногтя)      | от 5   | 1 h      |
| Ногти    | Сложный дизайн                                       | от 5   | 2 h      |
| Ногти    | Снятие без последующего покрытия                     | от 20  | 1 h      |
| Ногти    | Французский маникюр                                  | 5 BYN  | 1 h      |
| Педикюр  | Педикюр (обработка пальчиков без покрытия)           | 40 BYN | 1 h      |
| Педикюр  | Педикюр (обработка стопы и пальцев) без покрытия     | 45 BYN | 1 h      |
| Педикюр  | Педикюр с покрытием (без обработки стоп)             | 50 BYN | 1 h      |
| Педикюр  | Педикюр с покрытием (с обработкой стоп)              | 60 BYN | 1 h 30 m |
| Ресницы  | Комплекс лами + лами ресниц                          | 85 BYN | 3 h      |
| Ресницы  | ЛАМИ бровей (без окрашивания) + ламинирование ресниц | 80 BYN | 2 h 20 m |
| Ресницы  | Ламинирование ресниц                                 | 45 BYN | 1 h 30 m |
| Ресницы  | Окрашивание бровей + лами ресниц                     | 75 BYN | 3 h      |
| Ресницы  | Окрашивание нижних ресниц                            | 10 BYN | 15 min   |
| Ресницы  | Окрашивание ресниц                                   | 15 BYN | 30 min   |
| Ресницы  | Снятие ресниц                                        | 10 BYN | 1 h      |
| Стрижки  | Мужская, детская стрижка                             | от 25  | 1 h      |

Excerpt descriptions (from DIKIDI, usable verbatim): «Счастье для бровей» — «Уникальная
формула продукта позволяет получить мгновенный результат: увлажнение, блеск, питание,
активизация роста»; «Коррекция/прореживание без окрашивания» — «Коррекция бровей воском или
пинцетом без окрашивания»; «Комплекс Лами» — «комплекс включает: укладка, окрашивание,
коррекция»; «Лами бровей (без окрашивания)» — «Комплекс включает: укладка, коррекция. БЕЗ
ОКРАШИВАНИЯ»; «Окрашивание и коррекция бровей» — «Окрашивание бровей хной или краской +
коррекция». Other services have no public description — do not invent medical or outcome
claims.

### Reviews (verbatim from DIKIDI)

1. **Екатерина**, 2025-08-22, 5.0 — «Отличные девушки ! Спасибо большое за брови ☺️ Привет из
   Перми 🥰»
2. **Natasha**, 2025-06-04, 4.0 — «Добрый день. Была на окрашивании бровей у Ольги идеально
   сделала брови, и цвет понравился бровей, осталось очень довольна. Рекомендую мастера!»

Aggregate: 5.0 / 28 ratings / ~1.5 years. Always render the source platform name (DIKIDI) next
to the aggregate so the number is attributed.

### Instagram posts captured (36)

Full captions and permalinks are curated in `src/content/gallery.ts` (`gallery` and
`instagramPosts`); the raw capture is discarded and only the gitignored
`.cache/raw-assets/posts.json` manifest keeps the 36 source records, keyed to
`.cache/raw-assets/instagram/<capture-index>-<post-id>.jpg` (newest → oldest). The eight
published Instagram-strip assets are `public/images/instagram/ig-01.jpg`…`ig-08.jpg`; the hero,
studio and gallery chapters reuse other captures from the same set. The 8 photo posts and 28
reel covers are all usable as imagery; reel covers must be treated as stills, never described
as photos of a specific named client. [image-credits.md](image-credits.md) maps every local
file back to its post, permalink and like count.

## What could not be retrieved

- **Permanent makeup, tattoo and offline training prices** — named in the Instagram bio but
  absent from the DIKIDI catalogue. The site lists them as directions and sends guests to
  DIKIDI/Instagram for details, without prices.
- **Verified legal entity details** — no legal name, UNP or registration number found; do not
  invent them.
- **Master bios** — only names, roles and DIKIDI review counts are public. No bios invented.
- **Client consent for reviews and photos** — material is public, but written permission for
  the website has not been collected; the studio must confirm before launch.
- **Master portraits** — only 4 DIKIDI avatars; Ксюша has none. Never substitute a stock photo.
- **Live availability, seasonal schedules, promotions** — not part of the site.

## Needs client confirmation before launch

1. Address, phone, hours and the DIKIDI link are current.
2. Permission to republish the studio's Instagram photos (23 distinct posts reused across 31
   local image files), 3 DIKIDI interiors, 4 specialist avatars and 2 reviews on the studio
   website.
3. The Belarusian and English spellings of the brand, the place names and the master names
   proposed in [translation-notes.md](translation-notes.md#master-and-reviewer-name-spellings)
   (Ваўкавыск / Volkovysk, Людміла / Liudmila, …) — preferred forms to confirm before launch.
4. Whether prices are indicative (“от”) and when the studio wants them re-checked (prices are a
   snapshot dated 2026-12-10).
5. Preferred production domain (the site initially deploys to `*.vercel.app`).

`docs/content/image-credits.md` records the file-level sources;
`docs/content/translation-notes.md` records the translation policy and process, and
`docs/content/glossary.md` the RU/BE/EN term list.
