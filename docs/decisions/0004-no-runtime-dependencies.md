# 0004 — No runtime dependencies beyond the framework

Status: accepted
Date: 2026-12-10

## Context

Beauty-salon sites are usually assembled from a UI kit, an animation library, an icon pack and a
carousel plugin. Each adds bundle weight, framework-specific upgrade risk, accessibility gaps
and long-term maintenance cost for a site whose entire behaviour is: a mobile menu, language
switching, hover states, a filtered gallery with a lightbox and a running marquee.

The reference direction is editorial and typographic; the design value comes from layout, type
and photography, not from prebuilt components.

## Decision

Keep the runtime dependencies minimal: **Next.js, React, next-intl** and **sharp** (image
optimisation). Everything else is hand-written:

- CSS Modules and CSS custom properties for styling;
- CSS transitions/keyframes for reveal and marquee motion;
- a small `IntersectionObserver` client component for scroll reveals;
- a native `<dialog>`-style lightbox component built in the repo;
- inline SVG for the pixel-heart mark and decorative rules;
- no analytics, no tracking, no third-party scripts, no CDN fonts.

## Consequences

- Tiny JS payload and fewer supply-chain risks.
- Full control over accessibility, `prefers-reduced-motion` and visual details.
- More code to own; primitives are documented in `src/components/ui/**` and must stay generic.
- Any proposed dependency must justify itself against the budget above and be recorded in a new
  ADR.
