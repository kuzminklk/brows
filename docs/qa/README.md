# Quality assurance

Verification reports for each release/milestone live here, together with production screenshots
used in the README and documentation.

## Reports

| Date       | Report                                       | Scope                                                      |
| ---------- | -------------------------------------------- | ---------------------------------------------------------- |
| 2026-12-10 | [2026-12-10-launch.md](2026-12-10-launch.md) | v1 launch: content, i18n, build, accessibility, production |

## Screenshots

`docs/qa/screenshots/` holds production captures (desktop and mobile) referenced from the
README and the design documentation. They are captured from the deployed site, never from a
mockup. Keep file names stable (`desktop-hero.jpg`, `mobile-hero.jpg`, `desktop-services.jpg`,
`desktop-gallery.jpg`, `desktop-booking.jpg`, `mobile-menu.jpg`, `desktop-en.jpg`).

## What a verification report contains

1. Build and check results (`pnpm check`, `pnpm build`, bundle/route output).
2. Routes and HTTP statuses in production, per locale.
3. Metadata/hreflang/canonical/JSON-LD spot checks.
4. Accessibility checks (headings, focus order, keyboard menu/lightbox, reduced motion).
5. Content parity summary (i18n key counts, content override coverage).
6. Known limitations and follow-ups.
