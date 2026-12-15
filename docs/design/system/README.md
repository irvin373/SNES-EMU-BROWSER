# snes-web — design system

A pink (`#FF4273`) 90s CRT television in a dark living room. The game is the picture on the TV; everything else is the TV itself.

## Principles

1. **The screen is the interface.** Status, prompts and errors appear inside the screen as an on-screen display (OSD), like an old TV menu. Nothing floats over the page.
2. **The casing holds the controls.** Pause, reset, fullscreen and sound are physical push buttons on the TV panel, printed with plain labels.
3. **One moment of motion.** The screen powers on from a horizontal line when a game starts. No other automatic animation. Respect `prefers-reduced-motion`.
4. **Generic, never branded.** No real console, controller, logo or Nintendo color scheme is imitated.
5. **Bold in one place.** The CRT is the memorable element; the room around it stays dark and quiet.

## Voice (UI copy, Spanish only)

- Plain verbs, sentence case, no exclamation marks, no apologies.
- An action keeps its name: the button "Pausa" produces the OSD "Pausa".
- Errors say what happened and what to do: "Este archivo no es un ROM de SNES. Elige un archivo .sfc o .smc."
- No all-caps labels.

## Rules for builders

- Use tokens from `tokens.json`, never raw values. Generate CSS variables from it with a script.
- Fonts (`Silkscreen`, `Barlow Condensed`) are self-hosted in the app (e.g. `next/font`), never loaded from Google at runtime: the app collects no data and calls no third party except the emulator core CDN.
- Components: `CrtFrame`, `PanelButton`, `Osd`, `RomDropZone`, `ControlsLegend`. A component not listed in `components/` does not exist: stop and report.
- `components/bundle.css` is the visual reference; previews open directly in a browser.

## Accessibility floor

- Every panel button is a real `<button>` with a visible label and a visible focus ring.
- Pause and sound buttons use `aria-pressed`.
- The OSD region is `role="status"` (`role="alert"` for errors) so screen readers announce it.
- Contrast: `casing-ink` on `primary` 5.4:1, `phosphor` on `glass` and `error` on `glass` exceed 4.5:1. Never put small `primary` text on `glass` (4.4:1).
