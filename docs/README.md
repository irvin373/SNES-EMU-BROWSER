# snes-web — docs

Single source of truth for what `snes-web` is. The delivery model (how we work, agents, prompts, preflight) lives in the `workflow/` template, which is a separate repo and is not tracked here.

| Folder | What lives there |
|---|---|
| `canon/` | Product, benchmark, MVP, architecture, stack, data, environments |
| `design/` | Design system and approved screens |
| `specs/` | One spec per technical epic: `specs/<KEY>.md` |
| `decisions/` | Architecture decisions: `ADR-NNN.md` |
| `templates/` | Spec, read-back, result report, QA report, session table |

## Phase 0 decisions (2026-12-15)

| Question | Decision |
|---|---|
| Name | `snes-web` |
| Owner | Personal account `irvin373` |
| Repo | Existing `irvin373/SNES-EMU-BROWSER`; docs in `docs/` (no separate `<app>-docs` repo) |
| Visibility | Public (non-commercial demo) |
| GitHub plan | Free |
| Git identity | Personal email, matches the owner |

## ROM policy

ROM files (`*.sfc`, `*.smc`, ...) are never committed or deployed. The app loads a ROM chosen by the user from their own device. `smw_peach.sfc` is a Super Mario World hack (internal header `SUPER MARIOWORLD`), so it contains Nintendo content.
