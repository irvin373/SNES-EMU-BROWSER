import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const instance = {
    pause: vi.fn(),
    resume: vi.fn(),
    restart: vi.fn(),
    sendCommand: vi.fn(),
    exit: vi.fn(),
  };
  const launch = vi.fn(async () => instance);
  return { instance, launch };
});

vi.mock("nostalgist", () => ({
  Nostalgist: {
    launch: mocks.launch,
  },
}));

import { createEmulator } from "./emulator";

describe("createEmulator", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("launches Nostalgist with core 'snes9x', the ROM File, and the canvas element", async () => {
    const emulator = createEmulator();
    const rom = new File([new Uint8Array(256 * 1024)], "demo.sfc");
    const canvas = document.createElement("canvas");

    await emulator.launch(rom, canvas);

    expect(mocks.launch).toHaveBeenCalledTimes(1);
    expect(mocks.launch).toHaveBeenCalledWith({
      core: "snes9x",
      rom,
      element: canvas,
    });
  });

  it("delegates pause, resume, restart, and exit (preserving canvas) to the Nostalgist instance", async () => {
    const emulator = createEmulator();
    const rom = new File([new Uint8Array(256 * 1024)], "demo.sfc");
    const canvas = document.createElement("canvas");

    await emulator.launch(rom, canvas);

    emulator.pause();
    expect(mocks.instance.pause).toHaveBeenCalledTimes(1);

    emulator.resume();
    expect(mocks.instance.resume).toHaveBeenCalledTimes(1);

    emulator.restart();
    expect(mocks.instance.restart).toHaveBeenCalledTimes(1);

    emulator.exit();
    expect(mocks.instance.exit).toHaveBeenCalledTimes(1);
    expect(mocks.instance.exit).toHaveBeenCalledWith({ removeCanvas: false });
  });

  it("toggles RetroArch MUTE command idempotently via setMuted", async () => {
    const emulator = createEmulator();
    const rom = new File([new Uint8Array(256 * 1024)], "demo.sfc");
    const canvas = document.createElement("canvas");

    await emulator.launch(rom, canvas);

    emulator.setMuted(true);
    emulator.setMuted(true);
    expect(mocks.instance.sendCommand).toHaveBeenCalledTimes(1);
    expect(mocks.instance.sendCommand).toHaveBeenCalledWith("MUTE");

    emulator.setMuted(false);
    emulator.setMuted(false);
    expect(mocks.instance.sendCommand).toHaveBeenCalledTimes(2);
    expect(mocks.instance.sendCommand).toHaveBeenLastCalledWith("MUTE");
  });
});
