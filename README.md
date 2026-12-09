## About

### Description

«Ох Брови» is the website of a beauty studio in Волковыск, Belarus — brows, lashes, nails,
pedicure, permanent makeup, tattoos and men's haircuts at ул. Советская, 3. It is a fast,
statically pre-rendered one-page editorial site in Russian, Belarusian and English with the full
29-service price catalogue, the five real masters, a curated gallery of the studio's own work,
public DIKIDI reviews and direct booking links.

The visual language is a **black-and-pink fashion-magazine spread**: near-black ink
(`#0a0a0b`), warm paper (`#f5f0ea`), pale blush (`#ffd7e6`) and the studio's real hot-pink
(`#f92385`) used like ink — oversized Inter Tight display type, Cormorant Garamond italic accent
words, black-and-white studio photography with hard crops, hairline rules, chapter numbering and
one full hot-pink manifesto chapter. The studio's pixel-heart mark runs through the favicon, OG
images and decorative details. The art direction adapts the “Fearless Beauty” Behance reference,
recoloured from black/red to the salon's black/pink and filled with the studio's own material.

The site does not take bookings itself. Every “book” call to action is an external link to the
studio's public DIKIDI profile; phone, maps, Instagram and reviews are plain external links too.
There is no backend, no form, no cookie and no stored personal data.

![Ох Брови home page](docs/qa/screenshots/desktop-hero.jpg)

### Technologies

Development: Visual Studio Code, DeepSeek Harness (Agent Team: lead, designer, content, two
frontend developers, QA)
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)
Internationalisation: next-intl 4 — Russian (`ru`, default), Belarusian (`be`), English (`en`)
Styling: hand-written CSS Modules, CSS custom properties and design tokens
Typography: Inter Tight, Manrope and Cormorant Garamond via `next/font` at build time
Imagery: the studio's own Instagram and DIKIDI photography through `next/image` (sharp-backed
optimisation), served locally — never hotlinked or embedded
Motion: CSS transitions/keyframes plus small client primitives (reveal observer, marquee,
gallery lightbox), all disabled under `prefers-reduced-motion`
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity script
Deployment: Vercel (statically prerendered locales, security headers, no runtime dependencies)

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — behaviour specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — art direction, visual language, typography, reference captures
- [docs/content](docs/content) — content provenance, translation policy, image credits
- [docs/ops](docs/ops) — Vercel/GitHub deployment runbook
- [docs/qa](docs/qa) — verification reports and production screenshots

## State

### Path

Built with DeepSeek Harness (`DeepSeek V4.1 Flash (Max)`) and an Agent Team (lead, designer,
content, sections developer, pages developer, QA).

1. Captured the studio's public data from DIKIDI and Instagram (`@oh_bro.vi`) through the
   Composio MCP connection: 29 priced services, 5 masters, rating summary, reviews, interior
   photos, 36 Instagram media items
2. Defined the black-and-pink editorial system from the “Fearless Beauty” reference and the
   studio's real pixel-heart/hot-pink identity
3. Built the trilingual one-page narrative with the full price catalogue, master cards, gallery
   with filters and an accessible lightbox, reviews and booking chapter
4. Wrote the Russian, Belarusian and English content layer and the content/i18n contract tests
5. Added SEO (per-locale metadata, hreflang, sitemap, JSON-LD, per-locale OG images),
   accessibility and reduced-motion support
6. Documented the architecture, design system, content provenance and deployment
7. Published the repository on GitHub and launched production on Vercel —
   <https://oh-brovi.vercel.app> (`dpl_4bXxjHdydvjzZxkwWiAZHe8z81vd`, verified in
   [docs/qa/2026-12-10-launch.md](docs/qa/2026-12-10-launch.md))

### Pages

| Route               | Contents                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `/{locale}`         | Home: hero, marquee, manifesto, about, services (29), team (5), gallery (12), reviews, Instagram, booking, footer |
| `/{locale}/privacy` | Privacy policy (static, no data collection)                                                                       |
| `/{locale}/…`       | Localized 404 for unknown routes                                                                                  |

### To-dos

- Confirm the studio's current address, phone, hours and prices (snapshot dated 2026-12-10)
- Get written consent to republish the studio's Instagram photos, DIKIDI avatars and reviews
- Replace the placeholder production URL if a custom domain is chosen
- Add automated visual regression and Lighthouse checks to CI
- Consider a second content pass once the studio supplies professional photography

## Usage

### Requirements

Node.js 24+, pnpm 11+.

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

### Build

```bash
pnpm build        # production build, all three locales pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + content tests + unit tests
pnpm format       # write Prettier formatting
node scripts/check-i18n.mjs   # message parity only
```

### Regenerate brand/OG art

```bash
pnpm brand:assets   # favicons and per-locale OG images (sharp generator)
```

### Visit

Production: <https://oh-brovi.vercel.app>

The site is deployed on Vercel (project `oh-brovi`, team `kuzminklk-projects`) and the GitHub
repository is connected: every push to `main` triggers a production deployment. See
[docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md).

### Clone

```bash
git clone https://github.com/kuzminklk/brows
```

## Structure

```text
messages/            ru.json (source), be.json, en.json — every UI string
public/
  images/            studio photography (hero, studio, gallery, instagram, masters)
  brand/             pixel-heart mark, favicons, wordmark
  og/                per-locale Open Graph images
scripts/             i18n parity check, brand/OG asset generator
src/app/[locale]/    locale layout; home, privacy and localized 404 routes
src/app/             sitemap, robots, manifest
src/components/
  layout/            header, mobile menu, locale switcher, footer, sticky booking pill
  sections/          hero, marquee, manifesto, about, services, team, gallery,
                     reviews, instagram, booking
  ui/                section heading, reveal, marquee, lightbox, rules
src/content/         typed domain data (salon, services, specialists, reviews,
                     gallery, instagram) + per-locale overrides
src/i18n/            routing, request config, navigation helpers
src/lib/             site constants, SEO/JSON-LD helpers, formatting utilities
src/styles/          tokens, base layer, shared component classes
tests/               content contracts and pure-logic unit tests
docs/                specs, decisions, design, content, ops, qa
```

## Content & language policy

The user-facing content is Russian, Belarusian and English; code, comments and documentation are
English. Russian is the primary catalogue and the source for translations. The brand is
«Ох Брови» in Russian and Belarusian and «Ох Брови» / “Oh Brovi” in English. Interface copy lives
in `messages/*.json`; domain data lives in `src/content/*.ts` with per-locale overrides. See
[docs/content](docs/content) and
[docs/decisions/0003-message-catalogs-and-content-modules.md](docs/decisions/0003-message-catalogs-and-content-modules.md).

## Credits

Design direction adapted from the [Fearless Beauty — Salon Website
concept](https://www.behance.net/gallery/258254595/Fearless-Beauty-Salon-Website) (Shane UX/UI,
Behance); the site uses none of its text or imagery. Photography: the studio's own
`@oh_bro.vi` Instagram and DIKIDI profiles, used with the studio's permission — credits in
[docs/content/image-credits.md](docs/content/image-credits.md). Typefaces: Inter Tight, Manrope
and Cormorant Garamond, SIL Open Font License. Studio data captured from the public DIKIDI
profile and Instagram through Composio MCP. Built by [Digital Belarus](https://digital-belarus.vercel.app).

## License

MIT — see [LICENSE](LICENSE). Salon photography and brand assets are excluded from the MIT
license and belong to «Ох Брови».
