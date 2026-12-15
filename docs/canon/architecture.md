# Architecture

- **Components and repos:** one monorepo, `irvin373/SNES-EMU-BROWSER`. Web app at the repo root (Next.js); docs in `docs/`. No backend, no mobile.
- **Who calls whom:** the browser loads the static page → the user picks a ROM (`File`, kept in memory) → the app calls Nostalgist.js → Nostalgist downloads the `snes9x` core (WASM + JS) from jsDelivr and runs it on a `<canvas>` with Web Audio. No request carries the ROM or user data.
- **Modules (app):** `emulator/` (wrapper around Nostalgist: launch, pause, resume, restart, mute, exit), `ui/` (design system components: `CrtFrame`, `PanelButton`, `Osd`, `RomDropZone`, `ControlsLegend`), `app/` (the single page and its state machine: no-signal → loading → playing ⇄ paused; error states).
- **Base path:** `NEXT_PUBLIC_BASE_PATH` (default `/SNES-EMU-BROWSER` on GitHub Pages, empty elsewhere).
- **Severity path patterns** (used by the severity script, see `model/severity.md`):

| Signal | Paths / patterns |
|---|---|
| Migrations | none |
| Auth | none |
| Payments / legal / personal data | `**/emulator/**` (ROM handling must never leave the device) |
| Infrastructure | `.github/workflows/**`, `next.config.*` |
| Config / flags / env | `.env*`, `next.config.*`, `package.json`, `pnpm-lock.yaml` |

- **Shared registry files:**

| File | What it registers |
|---|---|
| `src/ui/tokens.css` (generated) | Design tokens as CSS variables |
| `src/app/copy.ts` | All Spanish UI copy |
