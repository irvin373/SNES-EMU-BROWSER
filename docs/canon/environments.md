# Environments

Hosting is Irvin's (issue #1, 2026-12-15). The app is a static export, deployable on any static host; GitHub Pages is prepared.

| Env | URL | Deployed from | Test accounts |
|---|---|---|---|
| dev | `http://localhost:3000` (`pnpm dev`) | any branch, local | none (no accounts) |
| stage | none | — | — |
| prod | `https://irvin373.github.io/SNES-EMU-BROWSER/` | `main`, via `.github/workflows/pages.yml` | none |

Deploy platform: GitHub Pages (source: GitHub Actions). Enabling Pages in the repo settings requires Irvin's confirmation.
