import type { Nostalgist } from "nostalgist";

export interface EmulatorController {
  launch(rom: File, canvas: HTMLCanvasElement): Promise<void>;
  pause(): void;
  resume(): void;
  restart(): void;
  setMuted(muted: boolean): void;
  exit(): void;
}

export function createEmulator(): EmulatorController {
  let instance: Nostalgist | null = null;
  let desiredMuted = false;
  let appliedMuted = false;

  return {
    async launch(rom: File, canvas: HTMLCanvasElement): Promise<void> {
      if (instance) {
        instance.exit({ removeCanvas: false });
        instance = null;
        appliedMuted = false;
      }

      const { Nostalgist } = await import("nostalgist");
      const launched = await Nostalgist.launch({
        core: "snes9x",
        rom,
        element: canvas,
      });

      instance = launched;
      appliedMuted = false;

      if (desiredMuted) {
        instance.sendCommand("MUTE");
        appliedMuted = true;
      }
    },

    pause(): void {
      instance?.pause();
    },

    resume(): void {
      instance?.resume();
    },

    restart(): void {
      instance?.restart();
    },

    setMuted(muted: boolean): void {
      desiredMuted = muted;
      if (instance && desiredMuted !== appliedMuted) {
        instance.sendCommand("MUTE");
        appliedMuted = desiredMuted;
      }
    },

    exit(): void {
      if (instance) {
        instance.exit({ removeCanvas: false });
        instance = null;
        appliedMuted = false;
      }
    },
  };
}
