# 0001 — Next.js App Router with next-intl and pre-rendered locales

Status: accepted
Date: 2026-12-10

## Context

«Ох Брови» needs a fast, credible, portfolio-grade site for a small beauty studio in
Volkovysk. The content is a single editorial narrative in three languages (Russian, Belarusian,
English) with a few interactive islands: a mobile menu, locale switching, gallery filters and a
keyboard-accessible lightbox. There is no backend, no form and no user data. The site must deploy
without infrastructure, be cheap to host and easy to maintain by a one-person studio.

## Decision

Use **Next.js 16 (App Router) + React 19 + strict TypeScript** with **next-intl 4** for locale
routing, metadata and message catalogues. Locales are `ru` (default), `be`, `en`, always
prefixed (`/ru`, `/be`, `/en`); `/` redirects to the default locale. All routes are statically
pre-rendered per locale with `generateStaticParams`. Interactive behaviour is isolated in small
`'use client'` components; sections, layout and metadata are server components.

Styling is hand-written CSS Modules over design tokens. No Tailwind, UI kit, icon library or
animation library.

## Alternatives considered

- **Astro + i18n** — excellent static output and tiny JS, but the team's shared conventions,
  component library and deployment runbooks are built around Next.js App Router; a second
  framework would slow delivery and complicate maintenance.
- **Plain HTML/CSS with a tiny build** — lowest complexity, but repeated layouts, metadata,
  sitemaps and locale routing would be hand-rolled and error-prone.
- **Single locale with client-side translation** — simpler routing but worse SEO, worse first
  paint and no real hreflang story; unacceptable for a local business site.

## Consequences

- Static HTML for the three locales, cacheable at the edge, no server state.
- Per-locale metadata, canonical URLs, hreflang alternates and OG tags are controlled in the
  layout/pages.
- The framework is a large dependency; upgrade it deliberately and keep the page shell lean.
- Server/client boundaries need discipline: content and data stay in server components; only
  interaction carries `'use client'`.
- next-intl owns message catalogues and navigation helpers; locale-prefixed links must go
  through `src/i18n/navigation.ts`.
