# PanelButton

A physical push button on the TV panel: a cap with its label printed below.

- **When to use:** the four session controls, in this order: Pausa, Reiniciar, Pantalla completa, Sonido.
- **States:** default (raised), pressed (`aria-pressed="true"`, cap sunk: Pausa while paused, Sonido while muted), focus (ring around the cap), disabled (no game loaded).
- **Labels:** "Pausa", "Reiniciar", "Pantalla completa", "Sonido". The label never changes with state; the pressed cap shows the state.
- **Caller provides:** label, `onClick`, `pressed` (toggle buttons only), `disabled`.
- **Do not:** use icons instead of labels, color the caps, or add more buttons.
