# Osd

On-screen display: text drawn inside the CRT screen, in the `osd` font with phosphor glow.

- **Variants:** `center` (title + text + optional hint + optional `osd-btn`), `paused` (center over a dimmed game), `error` (title in `error` (amber)), `corner` (small status top-right, e.g. "Sin sonido").
- **Copy:** title is one or two words ("Sin señal", "Pausa", "Cargando"); text is one sentence with the next action.
- **Roles:** `role="status"`; `error` uses `role="alert"`.
- **Caller provides:** title, text, hint, optional action button.
- **Do not:** show more than one centered OSD at a time, or use the `plate` font inside the screen.
