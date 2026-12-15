# MVP

Status: approved 2026-12-15 (Irvin, `/approved` in session, recorded on issue #1)

| # | Feature | Why it is in the MVP | Size | Becomes epic |
|---|---|---|---|---|
| 1 | Load ROM: drag-and-drop or file picker for `.sfc`/`.smc`; the file stays in browser memory | It is the main action and the product difference | S | {{KEY}} |
| 2 | Run the game: Nostalgist.js + `snes9x` core rendering on a canvas with audio | Without it there is no demo | M | {{KEY}} |
| 3 | Controls: fixed keyboard mapping shown on screen, plus standard gamepad | Desktop-only constraint; the user must know which keys to press | S | {{KEY}} |
| 4 | Session controls: pause/resume, reset, fullscreen, mute | Minimum control over a running game | S | {{KEY}} |
| 5 | Errors: clear Spanish message for an invalid file or an unsupported browser | Avoids a blank screen on the first failure | S | {{KEY}} |

## Explicitly out

| Feature | Why not now |
|---|---|
| Mobile / touch controls | Desktop only for the MVP (round 4) |
| Save states and in-game save (SRAM) persistence | Single-use demo |
| Remembering the ROM between visits (IndexedDB) | Single-use demo; ROM stays in memory only |
| Key remapping | Fixed mapping is enough for a demo |
| ROM library, accounts, backend | No data collected, no server |
| Analytics, legal disclaimer | Decided out in round 4 |
| Other languages | Spanish only |
| Shaders/filters, netplay, cheats | Not needed to prove the demo |
