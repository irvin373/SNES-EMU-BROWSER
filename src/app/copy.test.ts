import { describe, expect, it } from "vitest";
import { COPY } from "./copy";

describe("COPY registry", () => {
  it("exports all exact Spanish UI strings required by E1", () => {
    expect(COPY.brand).toBe("snes-web");

    expect(COPY.pageTitles).toEqual({
      noSignal: "Sin señal · snes-web",
      playing: "Jugando · snes-web",
      paused: "Pausa · snes-web",
      invalidFile: "Archivo no válido · snes-web",
      unsupported: "Navegador no compatible · snes-web",
    });

    expect(COPY.osd).toEqual({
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
    });

    expect(COPY.panel).toEqual({
      pause: "Pausa",
      restart: "Reiniciar",
      fullscreen: "Pantalla completa",
      sound: "Sonido",
    });

    expect(COPY.controls.title).toBe("Controles");
    expect(COPY.controls.note).toBe(
      "También funciona con un mando USB o Bluetooth.",
    );
    expect(COPY.controls.items).toEqual([
      { label: "Cruceta", keys: ["←", "↑", "↓", "→"] },
      { label: "B", keys: ["Z"] },
      { label: "A", keys: ["X"] },
      { label: "Y", keys: ["A"] },
      { label: "X", keys: ["S"] },
      { label: "L y R", keys: ["Q", "W"] },
      { label: "Start", keys: ["Enter"] },
      { label: "Select", keys: ["Shift derecho"] },
    ]);

    expect(COPY.demo).toEqual({
      loadButton: "Cargar smw_peach.sfc",
      fileName: "smw_peach.sfc",
    });
  });
});
