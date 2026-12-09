# Vercel deployment runbook

Operational runbook for publishing «Ох Брови» on Vercel from the standalone GitHub repository.
Written for the shared team infrastructure and contains **no secret values** — credentials live
outside the repository (see [Authentication](#authentication)).

- **Repository:** <https://github.com/kuzminklk/brows> (public, default branch `main`)
- **Clone URLs:** `https://github.com/kuzminklk/brows.git` — `git@github.com:kuzminklk/brows.git`
- **Vercel account:** `kuzminklk`, scope/team `kuzminklk-projects`
  (`team_eKHdlzyIpIXyna81thEhuUi0`)
- **Project:** `oh-brovi` — `prj_Z6AhqOQ0VOJwgeNzfD42BGvHBIew`
- **Canonical URL:** <https://oh-brovi.vercel.app> (generated project domain)
- **App root:** the repository is the standalone Next.js application, so the Vercel project root
  directory is the repository root (`./`). The parent monorepo path `web/brows` is _not_ used as
  a Vercel root directory.

## Live deployment

Production is deployed and verified (2026-12-10, v1 launch).

| Item            | Value                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Project         | `oh-brovi` — `prj_Z6AhqOQ0VOJwgeNzfD42BGvHBIew`, team `kuzminklk-projects`                                                            |
| Deployment      | `dpl_4bXxjHdydvjzZxkwWiAZHe8z81vd` — **READY**, target `production`, source `git` (first build via the `production-main` deploy hook) |
| Deployed commit | `982045b` — "docs(qa): record the production launch, QA evidence and deployment details"                                              |
| Canonical URL   | **<https://oh-brovi.vercel.app>**                                                                                                     |
| Aliases         | `oh-brovi-kuzminklk-projects.vercel.app`, `oh-brovi-git-main-kuzminklk-projects.vercel.app`, immutable build host                     |
| Git integration | connected: GitHub `kuzminklk/brows`, production branch `main`                                                                         |
| Deploy hook     | `production-main` (id `7FZmBaRr9F`) for `main`; URL stored outside the repo at `~/.config/oh-brovi/vercel-deploy-hook` (mode `600`)   |
| Build           | Next.js preset, Node.js 24.x, `pnpm install` + `pnpm build`; 11/11 static routes generated                                            |
| Environment     | `NEXT_PUBLIC_SITE_URL=https://oh-brovi.vercel.app` (production + preview) pins canonical/hreflang/OG                                  |
| Static routes   | `/ru`, `/be`, `/en`, `/{locale}/privacy` prerendered; `/[locale]/[...rest]` on demand for the localized 404                           |

Verified after `READY`:

| URL                                                    | Result                                                            |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| <https://oh-brovi.vercel.app/>                         | `307` → `/ru`                                                     |
| <https://oh-brovi.vercel.app/ru>                       | `200`; «Ох Брови — студия бровей, ресниц и маникюра в Волковыске» |
| <https://oh-brovi.vercel.app/be>                       | `200`; «Ох Брови — студыя броваў, вейкаў і манікюру ў Ваўкавыску» |
| <https://oh-brovi.vercel.app/en>                       | `200`; "Oh Brovi — brow, lash and nail studio in Volkovysk"       |
| `/{locale}/privacy`                                    | `200` in all three locales                                        |
| `/ru/unknown-page`                                     | `404` with the localized not-found page                           |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | `200`                                                             |
| `/og/og-{ru,be,en}.jpg`, `/brand/favicon.svg`          | `200`                                                             |

The URL above is the deployment whose content was manually verified. Later documentation-only
commits rebuild byte-identical site content; re-check the deployment list if in doubt.

Canonical URLs, hreflang alternates and `og:url` use `https://oh-brovi.vercel.app` because
`NEXT_PUBLIC_SITE_URL` is set at build time; adding a custom domain later means updating that
variable and rebuilding.

The deploy hook path is referenced in this repo, its value never. If the hook is rotated in the
dashboard, overwrite `~/.config/oh-brovi/vercel-deploy-hook` with the new URL.

## Prerequisites

| Requirement     | Value / note                                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| GitHub CLI      | authenticated as `kuzminklk`; repository public                                                                      |
| Node.js         | 24.x (Next.js 16 requires Node ≥ 20.9; Vercel project pinned to 24.x)                                                |
| pnpm            | 11.2.2 — pinned via `"packageManager": "pnpm@11.2.2"`                                                                |
| Vercel CLI      | 68.x, run ephemeral with `pnpm dlx vercel@latest` — do **not** add it to `package.json`                              |
| Vercel account  | `kuzminklk` with TOTP 2FA; team `kuzminklk-projects`                                                                 |
| GitHub ↔ Vercel | GitHub integration (Vercel GitHub App) already installed for `kuzminklk`; repository connected as the project source |

Local `.next/`, `.next-*/`, `node_modules/` and `.vercel/` are git-ignored and must never be
committed.

## Authentication

### Credential

- **Path:** `~/.config/digital-belarus/vercel-token` — outside the repository, directory mode
  `700`, file mode `600`. Never commit it, never paste it into chat or docs, never put it in
  `.env*`.
- **Scope:** account `kuzminklk`, team `kuzminklk-projects`
  (`team_eKHdlzyIpIXyna81thEhuUi0`). It is the shared team session token used by all sibling
  projects.
- **Verified:**
  - `VERCEL_TOKEN="$(cat ~/.config/digital-belarus/vercel-token)" pnpm dlx vercel@latest whoami`
    → `kuzminklk`
  - `vercel project inspect oh-brovi --scope kuzminklk-projects` → project found
- **Limitation:** production deployments created **from the CLI** can be rejected with
  `Challenge required` (TOTP-gated sensitive action). Deploy through the Git integration
  (push to `main`) or the project deploy hook instead. Read/manage API calls work with it.
- **Rotation:** create a durable dashboard token at
  <https://vercel.com/account/settings/tokens> (scope `kuzminklk-projects`, no expiration) and
  overwrite the file above.

## Provisioning the project (done for oh-brovi)

```bash
export VERCEL_TOKEN="$(cat ~/.config/digital-belarus/vercel-token)"

# 1. create the project in the team
pnpm dlx vercel@latest project create oh-brovi --scope kuzminklk-projects

# 2. pin runtime and build commands through the REST API
curl -sS -X PATCH \
  "https://api.vercel.com/v9/projects/prj_Z6AhqOQ0VOJwgeNzfD42BGvHBIew?teamId=team_eKHdlzyIpIXyna81thEhuUi0" \
  -H "Authorization: Bearer $VERCEL_TOKEN" -H 'Content-Type: application/json' \
  -d '{"nodeVersion":"24.x","framework":"nextjs","buildCommand":"pnpm build","installCommand":"pnpm install"}'

# 3. link the working copy (writes git-ignored .vercel/)
pnpm dlx vercel@latest link --project oh-brovi --scope kuzminklk-projects --yes

# 4. after pushing main, connect the Git repository
pnpm dlx vercel@latest git connect --scope kuzminklk-projects
```

Once the Git integration is connected, every push to `main` produces a production deployment;
pushes to other branches produce preview deployments.

## Project settings

| Setting               | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Team / scope          | `kuzminklk-projects`                                       |
| Project name          | `oh-brovi`                                                 |
| Framework preset      | Next.js (set explicitly)                                   |
| Root Directory        | `./`                                                       |
| Build Command         | `pnpm build` (explicit; auto-detected default is the same) |
| Install Command       | `pnpm install`                                             |
| Output Directory      | `.next` (Next.js default, leave empty)                     |
| Node.js Version       | **24.x** (pinned through the API)                          |
| Production Branch     | `main`                                                     |
| Environment Variables | `NEXT_PUBLIC_SITE_URL=https://oh-brovi.vercel.app`         |
| Domains               | `oh-brovi.vercel.app`                                      |

`NEXT_PUBLIC_SITE_URL` pins canonical/hreflang/OG URLs so they stay stable regardless of which
deployment-specific Vercel hostname serves the request. Changing the domain later means updating
this variable and rebuilding.

## Deploying

```bash
git push origin main   # Git integration builds and promotes production
```

### Deploy hook (fallback)

A deploy hook named `production-main` can replay the latest `main` commit without a push. The
hook URL is a secret stored outside the repository at
`~/.config/oh-brovi/vercel-deploy-hook` (mode `600`), never in git or docs.

```bash
curl -fsS -X POST "$(cat ~/.config/oh-brovi/vercel-deploy-hook)"
```

Manage/rotate it in the dashboard: Project → **Settings → Git → Deploy Hooks**.

## Post-deploy verification

```bash
pnpm dlx vercel@latest list --scope kuzminklk-projects   # newest oh-brovi deployment READY

for l in ru be en; do
  curl -sS -o /dev/null -w "/$l -> %{http_code}\n" "https://oh-brovi.vercel.app/$l"
done
curl -sS https://oh-brovi.vercel.app/ru | grep -oE '<title>[^<]+' | head -1
curl -sS -o /dev/null -w "/ru/privacy -> %{http_code}\n" https://oh-brovi.vercel.app/ru/privacy
```

Expected: `200` for all three locales and privacy, `/` redirects to `/ru`, localized 404 returns
`404`. Record the deployment id/commit in the [Live deployment](#live-deployment) table and in
`docs/qa/`.

## Rollback

- **Dashboard:** Project → Deployments → open the last known-good `READY` production deployment
  → ⋯ → **Promote to Production**.
- **Git:** `git revert <sha> && git push origin main`; the Git integration rebuilds production
  from the reverted state.

## Troubleshooting

| Symptom                                             | Cause / fix                                                                                                          |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ERR_PNPM_IGNORED_BUILDS` during install            | pnpm 11 asks for explicit build-script approval; `pnpm-workspace.yaml` `allowBuilds` controls it. Keep it committed. |
| `No framework detected`                             | Framework preset must be **Next.js** (already pinned through the API).                                               |
| Build uses Node < 20.9                              | Project → Settings → General → Node.js Version → **24.x** (already pinned).                                          |
| `next-intl` plugin resolution error                 | Ensure `src/i18n/request.ts` is committed; `next.config.ts` points at it.                                            |
| Canonical/OG URLs show a deployment hostname        | `NEXT_PUBLIC_SITE_URL` is missing from the Vercel environment; add it and redeploy.                                  |
| Deploy shows old content                            | Confirm the commit is on `main` and the production branch is `main` in Settings → Git.                               |
| `vercel deploy --prod` answers `Challenge required` | Expected for the session token; deploy via push or the deploy hook instead.                                          |
| Images 404 or unoptimised                           | `sharp` must stay in dependencies; `public/images/**` must be committed; check `next.config.ts` image settings.      |

## Security rules

- Never commit `VERCEL_TOKEN`, `.env*`, the deploy hook URL or the contents of
  `~/.config/digital-belarus/`. Credential paths may be referenced in docs; values never.
- The site needs no secrets at runtime and stores no user data; do not add environment
  variables "just in case".
- Keep `main` deployable: every push publishes production. Use branches + preview deployments
  for risky changes.
