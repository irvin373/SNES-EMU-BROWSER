# Stack

Approved by Irvin 2026-12-15 (issue #1). Allowed technologies and versions. Anything not here needs a spec line and makes the PR at least medium severity.

| Layer | Technology | Version |
|---|---|---|
| Backend | None (static site, no server code) | — |
| Web | Next.js (App Router, `output: "export"`), React, TypeScript | next 16.5.x |
| Emulator | `nostalgist` (Nostalgist.js) with the RetroArch `snes9x` core | 0.23.x |
| Styles | CSS Modules + CSS variables generated from `docs/design/system/tokens.json` | — |
| Fonts | Silkscreen, Barlow Condensed via `next/font` (self-hosted at build) | — |
| Database | None | — |
| Package manager | pnpm | lockfile committed |
| Runtime (build) | Node.js | 24.x |
| Tests / E2E | Vitest + Testing Library / Playwright | latest at setup |
| Deploy | GitHub Actions → GitHub Pages | — |

ADRs: `decisions/ADR-001.md` (emulator), `decisions/ADR-002.md` (static export + GitHub Pages).
