# CrtFrame

The TV: casing, curved screen with scanlines, title plate with power LED, and the button panel.

- **When to use:** once per page; it wraps the emulator canvas.
- **Variants:** `off` (no game: glass screen, LED off, no halo) and `on` (game running: `crt--on`, LED on, room halo, power-on animation once).
- **Caller provides:** the screen content (the game `<canvas>` and/or an `Osd`), and the panel buttons.
- **Title plate:** text "snes-web" plus the LED. Nothing else on the casing.
- **Do not:** add a logo, change the 4:3 screen ratio, put text outside the screen or the plate, or animate anything besides power-on.
