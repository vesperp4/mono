# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Copilot, Cursor and others) working in
this repo. The rules are the same ones humans follow in [CONTRIBUTING.md](./CONTRIBUTING.md);
this file collects what an agent needs and cannot work out from the code alone.

Nested `AGENTS.md` files (for example `apps/mainsite/web/AGENTS.md`) add rules for their
subtree. Read them when you work there.

## The repo

| Path                    | What                                                  | Ships to                                   |
| ----------------------- | ----------------------------------------------------- | ------------------------------------------ |
| `apps/mainsite/web`     | Public site, Next.js, static export                   | Azure Static Web Apps, vesperp4.com        |
| `apps/mainsite/studio`  | Sanity Studio for blog and events                     | `sanity deploy`                            |
| `apps/portal/web`       | Member portal frontend, Next.js                       | Azure Static Web Apps, portal.vesperp4.com |
| `apps/portal/api`       | Members API, Rust (Axum + sqlx) on Postgres           | Azure Container Apps                       |
| `apps/tv/*`             | 24/7 streaming channel: web, engine, packager, studio | see `docs/tv-architecture.md`              |
| `apps/ops/alerts-relay` | Alert relay worker                                    | see its README                             |
| `packages/*`            | Shared ESLint and TypeScript configs                  |                                            |

Boundaries that must hold:

- The mainsite is content only and makes no API calls. Its dynamic content comes from Sanity
  at build time.
- Member data lives only in Postgres, owned by `portal-api`. Sanity never stores member data;
  Postgres never stores editorial content.
- Cloud resources (Bicep) live in the separate `vesperp4/infra` repo, not here. This repo
  bumps image tags there through `.github/workflows/_update-infra.yaml`.
- Sign-in never creates members or changes their status, and responses never reveal whether an
  address is registered. See `apps/portal/api/src/auth/mod.rs`.
- This repo is public. No member data, real email addresses or internal details in code,
  fixtures, commits or PRs.

## Commands

`mise` is the front door: `mise tasks` lists everything.

- Setup: `mise install && mise run setup`
- Gate for one app: `mise run check-mainsite-web`, `check-portal-web`, `check-tv-web`,
  `check-tv-engine`, `check-portal-api`
- `alerts-relay` has no task: `pnpm turbo lint typecheck test --filter=alerts-relay`. The
  studios only have `typecheck` and `build`.
- Every local gate, before pushing: `mise run check`
- Format only the files you touched: `pnpm exec prettier --write <files>`. `mise run format`
  and `format-check` currently match no package, so a green result proves nothing.
- Postgres for the API and its integration tests: `mise run db-up` (needs Docker)

Non-interactive shells do not activate mise. Put the shims on `PATH` first:
`export PATH="$HOME/.local/share/mise/shims:$PATH"`.

## Done means

- The gate for every app you touched passes locally.
- `mainsite-web` enforces 95% line and 82% branch coverage. A new component or helper needs a
  test in `test/` in the same change; the failure shows up as a coverage error, not a missing
  test.
- `portal-api` passes `cargo fmt`, `cargo clippy -D warnings`, `cargo deny` and its tests.
- If you could not run a gate, say so in the PR instead of ticking the box.
- Docs are updated when behavior changes.

## Commits and pull requests

- Never push to `main`. Branch off `main` (`feat/`, `fix/`, `chore/`, `docs/`), open a PR,
  fill in the PR template. Maintainers squash merge; agents do not merge.
- Conventional Commits are enforced by the commit-msg hook and the PR title check. The PR
  title becomes the squash commit. Scope it to the component: `fix(portal-api): ...`,
  `feat(mainsite): ...`.
- release-please picks the app from the changed paths, not the scope, and the version bump from
  the type. Keep a PR to one app, and use `fix` or `feat` for anything that must ship: `chore`,
  `build` and `ci` do not open a release.
- Do not edit `CHANGELOG.md` files or package versions by hand. release-please owns them.
- Merging to `main` deploys the web app whose path changed. A change only to the root lockfile
  or `packages/` deploys nothing. `portal-api`, `tv-engine` and `tv-packager` ship from release
  tags, and `portal-api` production needs a reviewer's approval.

## Dependencies and security

- pnpm only. Advisories are fixed in this order: upgrade, remove the dependency, replace it,
  and only then ignore. `cargo deny` runs with zero ignores.
- Overrides in the root `package.json` are bounded floors (`^x.y.z` within the affected
  major), never open-ended. A few older entries use `>=`; do not copy them.
- `security-fix.yaml` opens lockfile-only fix PRs from `security-fix/*` branches. Check for one
  before fixing an advisory by hand. Each daily scan keeps one tracking issue, and a scan can be
  green while that issue is open.
- Never commit secrets or `.env` files. Document new variables in the app's `.env.example`.

## Traps

- A fresh git worktree fails the pre-commit `lint` hook until you run
  `pnpm install --frozen-lockfile` in it; worktrees do not share `node_modules`.
- Next.js here is newer than most training data. Check `node_modules/next/dist/docs/`
  before using an API you remember.
- `portal-api` integration tests and `mise run check-portal-api` fail without Postgres on
  `localhost:5432`.
- Never edit a migration that is already on `main`. The API runs them at startup and sqlx
  refuses a changed checksum. Add a new numbered file in `apps/portal/api/migrations/`.

## Where to read more

- `docs/project-structure.md`: full layout of every app
- `docs/cicd-pipeline.md`: workflows, deploys, releases
- `docs/entra-identity.md`: sign-in and Azure identity
- `docs/tv-architecture.md`: the streaming stack
- `docs/alerting.md`: what alerts, where, and why
- `docs/maintaining.md`: running the repo, plus more traps from real incidents
- `docs/glossary.md`: terms
