# Documentation

| Folder                 | Contents                                                  |
| ---------------------- | --------------------------------------------------------- |
| [specs](specs)         | Behaviour specifications and acceptance criteria          |
| [decisions](decisions) | Architecture decision records (context, decision, risk)   |
| [design](design)       | Art direction, visual language, typography, motion        |
| [content](content)     | Content provenance, translation policy, glossary, credits |
| [ops](ops)             | Vercel/GitHub deployment runbook                          |
| [qa](qa)               | Verification reports and production screenshots           |

Documentation is written in English. User-facing copy lives in [`messages`](../messages) and
the Russian seeds of [`src/content`](../src/content). Start with [../AGENTS.md](../AGENTS.md)
for day-to-day conventions.

## Reading order for a new contributor

1. [../README.md](../README.md) — what the project is and how to run it.
2. [specs/landing-page.md](specs/landing-page.md) — what the page must do.
3. [decisions/0001-nextjs-app-router-next-intl.md](decisions/0001-nextjs-app-router-next-intl.md)
   — why the stack is what it is.
4. [design/visual-language.md](design/visual-language.md) — how it should look.
5. [content/translation-notes.md](content/translation-notes.md) — how to write copy.

## Maintaining this documentation

- Change behaviour → update the matching spec and the acceptance criteria.
- Change the visual language → update `docs/design/**` and add an ADR if the direction moves.
- Change content policy, provenance or translations → update `docs/content/**`.
- Change infrastructure/deployment → update `docs/ops/**`.
- Every release gets a dated report with screenshots under `docs/qa/**`.
