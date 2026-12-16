export interface ControlLegendItem {
  readonly label: string;
  readonly keys: readonly string[];
}

export const COPY = {
  brand: "snes-web",
  pageTitles: {
    noSignal: "Sin señal · snes-web",
    playing: "Jugando · snes-web",
    paused: "Pausa · snes-web",
    invalidFile: "Archivo no válido · snes-web",
    unsupported: "Navegador no compatible · snes-web",
  },
  osd: {
    noSignalTitle: "Sin señal",
    noSignalText: "Arrastra tu ROM a la pantalla",
    noSignalHint: "Archivos .sfc o .smc. El ROM no sale de tu equipo.",
    pickRomButton: "Elegir ROM",
    dropOverTitle: "Suelta para jugar",
    loadingTitle: "Cargando",
    pausedTitle: "Pausa",
    pausedHint: "Pulsa Pausa para seguir",
    mutedCorner: "Sin sonido",
    invalidFileTitle: "Archivo no válido",
    invalidFileText:
      "Este archivo no es un ROM de SNES. Elige un archivo .sfc o .smc.",
    pickAnotherRomButton: "Elegir otro ROM",
    unsupportedTitle: "Navegador no compatible",
    unsupportedText:
      "Este navegador no puede ejecutar el emulador. Abre la demo en Chrome, Edge o Firefox de escritorio.",
  },
  panel: {
    pause: "Pausa",
    restart: "Reiniciar",
    fullscreen: "Pantalla completa",
    sound: "Sonido",
  },
  controls: {
    title: "Controles",
    items: [
      { label: "Cruceta", keys: ["←", "↑", "↓", "→"] },
      { label: "B", keys: ["Z"] },
      { label: "A", keys: ["X"] },
      { label: "Y", keys: ["A"] },
      { label: "X", keys: ["S"] },
      { label: "L y R", keys: ["Q", "W"] },
      { label: "Start", keys: ["Enter"] },
      { label: "Select", keys: ["Shift derecho"] },
    ] satisfies readonly ControlLegendItem[],
    note: "También funciona con un mando USB o Bluetooth.",
  },
  demo: {
    loadButton: "Cargar smw_peach.sfc",
    fileName: "smw_peach.sfc",
  },
} as const;
