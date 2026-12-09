# Translation glossary

Status: complete for the first build. Owner: content. Companion to
[translation-notes.md](translation-notes.md).

Russian is the source column. Use these forms consistently across
`messages/{be,en}.json` and `src/content/locales/{be,en}.ts`; add a row before introducing a
new term. Proper nouns are transliterated once and then kept stable.

## Brand, places and platforms

| Russian (source)          | Belarusian                | English                   | Notes                                                                                                  |
| ------------------------- | ------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------ |
| «Ох Брови»                | «Ох Брови»                | Oh Brovi                  | Cyrillic wordmark in ru/be; Latin prose form in en. Never translate the meaning.                       |
| ОХ БРОВИ (wordmark)       | ОХ БРОВИ                  | OH BROVI                  | Display wordmark; uppercase is a visual treatment, keep the name.                                      |
| Beauty-студия             | студыя прыгажосці         | beauty studio             | Belarusian does not keep the English "Beauty-" prefix in prose; "beauty studio" is the English phrase. |
| Волковыск                 | Ваўкавыск                 | Volkovysk                 | Belarusian official name in be copy; conventional English spelling in en copy.                         |
| ул. Советская, 3          | вул. Савецкая, 3          | 3 Sovetskaya Street       | Locale-specific street forms; numbers and the map link are language-independent.                       |
| DIKIDI                    | DIKIDI                    | DIKIDI                    | Platform name, never translated or declined.                                                           |
| Instagram                 | Instagram                 | Instagram                 | Platform name; `@oh_bro.vi` stays as-is.                                                               |
| Direct (Instagram)        | Direct                    | Direct                    | Keep the platform feature name.                                                                        |
| Digital Belarus           | Digital Belarus           | Digital Belarus           | Author credit, never translated.                                                                       |
| BYN                       | BYN                       | BYN                       | Currency code; prices keep their numeric value.                                                        |
| localStorage, IP, cookies | localStorage, IP, cookies | localStorage, IP, cookies | Technical terms kept verbatim in all locales.                                                          |

## People and roles

| Russian (source)         | Belarusian                | English                    | Notes                                                                |
| ------------------------ | ------------------------- | -------------------------- | -------------------------------------------------------------------- |
| Ксюша                    | Ксюша                     | Ksyusha                    | Master, hairdresser.                                                 |
| Людмила                  | Людміла                   | Liudmila                   | Master, nail artist.                                                 |
| Маргарита                | Маргарыта                 | Margarita                  | Master, brow artist.                                                 |
| Оксана                   | Аксана                    | Oksana                     | Master, lash lamination specialist and brow artist.                  |
| Ольга                    | Вольга                    | Olga                       | Master, nail artist and instructor.                                  |
| Екатерина                | Кацярына                  | Ekaterina                  | Reviewer (public DIKIDI review).                                     |
| Natasha                  | Natasha                   | Natasha                    | Reviewer; keeps her own Latin spelling everywhere.                   |
| мастер                   | майстар (мн. майстры)     | master                     | The studio's own word for its artists in the team chapter.           |
| бровист                  | бровіст                   | brow artist                | Craft role.                                                          |
| ламимейкер               | ламімейкер                | lash lamination specialist | Craft role.                                                          |
| мастер ногтевого сервиса | майстар ногцевага сэрвісу | nail artist                | Craft role.                                                          |
| парикмахер               | парыкмахер                | hairdresser                | Craft role.                                                          |
| преподаватель            | выкладчык                 | instructor                 | Olga's second role.                                                  |
| команда                  | каманда                   | team                       | Manifesto signature: «— каманда „Ох Брови“» / "— the Oh Brovi team". |

## Services and treatments

| Russian (source)               | Belarusian                    | English                             | Notes                                                                                 |
| ------------------------------ | ----------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------- |
| брови                          | бровы                         | brows                               | Section noun.                                                                         |
| ресницы                        | вейкі                         | lashes                              | Section noun.                                                                         |
| ногти                          | пазногці                      | nails                               | Section noun.                                                                         |
| маникюр                        | манікюр                       | manicure                            |                                                                                       |
| педикюр                        | педыкюр                       | pedicure                            |                                                                                       |
| стрижки                        | стрыжкі                       | haircuts                            |                                                                                       |
| ламинирование (бровей, ресниц) | ламінаванне (броваў, вейкаў)  | lamination                          |                                                                                       |
| ламинирование с окрашиванием   | ламінаванне з фарбаваннем     | lamination with tint                |                                                                                       |
| окрашивание                    | фарбаванне                    | tint (brows, lashes); colour (hair) | Brows/lashes are tinted; hair is coloured.                                            |
| осветление                     | асвятленне                    | lightening                          |                                                                                       |
| коррекция (бровей)             | карэкцыя (броваў)             | shaping / correction                | "Brow shaping" reads more naturally in English.                                       |
| прореживание                   | прарэджванне                  | thinning                            |                                                                                       |
| оформление бровей              | афармленне броваў             | brow design                         |                                                                                       |
| перманентный макияж            | перманентны макіяж            | permanent makeup                    |                                                                                       |
| перманент (короткая форма)     | перманент                     | permanent                           | Marquee / filter word only.                                                           |
| тату, мини-тату                | тату, міні-тату               | tattoos, mini tattoos               |                                                                                       |
| наращивание ногтей             | нарошчванне пазногцяў         | nail extensions                     |                                                                                       |
| покрытие                       | пакрыццё                      | polish / coating                    |                                                                                       |
| снятие                         | зняцце                        | removal                             |                                                                                       |
| комбинированный маникюр        | камбінаваны манікюр           | combo manicure                      | DIKIDI service name.                                                                  |
| обрезной маникюр               | абрэзны манікюр               | trim manicure                       |                                                                                       |
| французский маникюр            | французскі манікюр            | French manicure                     |                                                                                       |
| сложный дизайн                 | складаны дызайн               | elaborate nail art                  |                                                                                       |
| ремонт (ногтя)                 | рамонт (пазногця)             | repair                              | Restoring sidewalls and length.                                                       |
| укладка (бровей, волос)        | укладка                       | styling                             |                                                                                       |
| хна                            | хна                           | henna                               |                                                                                       |
| пинцет                         | пінцэт                        | tweezers                            |                                                                                       |
| кисть                          | пэндзаль                      | brush                               |                                                                                       |
| пилочка                        | пілачка                       | nail file                           |                                                                                       |
| «Лапочка» (комплекс)           | «Лапачка»                     | Lapochka set                        | Fixture name, transliterated; then described in English ("set with brow lamination"). |
| Лами (комплекс)                | Ламі                          | Lami set                            | Short form of "ламинирование", kept as a name.                                        |
| Счастье для бровей             | Шчасце для броваў             | Happiness for brows                 | DIKIDI product-service name.                                                          |
| мужская и детская стрижка      | мужчынская і дзіцячая стрыжка | men's and kids' haircut             |                                                                                       |
| обучение офлайн                | навучанне афлайн              | offline training                    |                                                                                       |
| закулисье                      | закуліссе                     | backstage                           |                                                                                       |
| образ (после процедуры)        | вобраз                        | look                                | As in "a look after lash lamination".                                                 |
| бордовый акцент                | бардовы акцэнт                | burgundy accent                     | Hair colour.                                                                          |
| натуральный эффект             | натуральны эфект              | natural effect                      |                                                                                       |

## Interface and marketing terms

| Russian (source)                | Belarusian           | English          | Notes                                                                   |
| ------------------------------- | -------------------- | ---------------- | ----------------------------------------------------------------------- |
| студия                          | студыя               | studio           |                                                                         |
| услуги                          | паслугі              | services         |                                                                         |
| работы                          | працы                | works            |                                                                         |
| отзывы                          | водгукі              | reviews          |                                                                         |
| оценка / оценок                 | ацэнка / ацэнак      | rating / ratings | `team.reviews` is an ICU plural; `common.reviewsCount` is a flat label. |
| рейтинг                         | рэйтынг              | rating           | As in "5.0 rating on DIKIDI".                                           |
| мастера                         | майстры              | masters          | Nav and team chapter.                                                   |
| контакты                        | кантакты             | contacts         |                                                                         |
| запись, записаться              | запіс, запісацца     | booking, book    |                                                                         |
| онлайн-запись                   | анлайн-запіс         | online booking   |                                                                         |
| маршрут                         | маршрут              | directions       | Same word in Belarusian.                                                |
| красота                         | прыгажосць           | beauty           | Hero accent word.                                                       |
| характер                        | характар             | character        | Hero/manifesto voice.                                                   |
| шаблон                          | шаблон               | template         | Manifesto: "Beauty starts where the template ends."                     |
| подписчики                      | падпісчыкі           | followers        | Instagram counter.                                                      |
| публикации                      | публікацыі           | posts            | Instagram counter.                                                      |
| отметки «Нравится»              | адзнакі «Падабаецца» | likes            | Instagram like label.                                                   |
| конфиденциальность, приватность | прыватнасць          | privacy          | Privacy page.                                                           |
| безопасность                    | бяспека              | security         | Privacy page.                                                           |
| серверные журналы               | серверныя журналы    | server logs      | Privacy page.                                                           |
| права                           | правы                | rights           | "All rights reserved" → «Усе правы ахоўваюцца».                         |
| обучение (маркетинговое)        | навучанне            | training         | Marquee / services directions.                                          |

## Typographic conventions

- Quotation marks: `«…»` in ru and be; English body copy uses `“…”` when quoting a phrase and
  no quotation marks around the brand in prose.
- Dashes: em dash `—` with spaces in all locales, exactly as the Russian source.
- Apostrophe in Belarusian: the typographic `’` (`аб’ёму`, `з’явяцца`), never `'` or `ъ`.
- Ellipsis: not used; the source uses full stops and dashes.
- Uppercase is a CSS treatment for display type; keep the message value in the case the
  Russian source uses (uppercase display keys stay uppercase, accents stay lowercase).
