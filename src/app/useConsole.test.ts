import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { EmulatorController } from "@/emulator/emulator";
import { useConsole } from "./useConsole";

const KIB = 1024;

function makeMockEmulator(
  overrides: Partial<EmulatorController> = {},
): EmulatorController {
  return {
    launch: vi.fn(async () => undefined),
    pause: vi.fn(),
    resume: vi.fn(),
    restart: vi.fn(),
    setMuted: vi.fn(),
    exit: vi.fn(),
    ...overrides,
  };
}

function makeValidRom(name = "demo.sfc"): File {
  return new File([new Uint8Array(256 * KIB)], name);
}

function makeInvalidFile(name = "notes.txt"): File {
  return new File(["hello"], name, { type: "text/plain" });
}

describe("useConsole", () => {
  it("transitions to unsupported on mount when browser capabilities are missing", () => {
    const emulator = makeMockEmulator();
    const { result } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => false,
      }),
    );

    expect(result.current.status).toBe("unsupported");
    expect(result.current.isGameRunning).toBe(false);
    expect(document.title).toBe("Navegador no compatible · snes-web");
  });

  it("transitions no-signal -> invalid-file on bad file and back to no-signal on resetInvalid", async () => {
    const emulator = makeMockEmulator();
    const { result } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => true,
      }),
    );

    expect(result.current.status).toBe("no-signal");
    expect(document.title).toBe("Sin señal · snes-web");

    await act(async () => {
      await result.current.selectFile(makeInvalidFile());
    });

    expect(result.current.status).toBe("invalid-file");
    expect(document.title).toBe("Archivo no válido · snes-web");
    expect(emulator.launch).not.toHaveBeenCalled();

    act(() => {
      result.current.resetInvalid();
    });

    expect(result.current.status).toBe("no-signal");
    expect(document.title).toBe("Sin señal · snes-web");
  });

  it("transitions no-signal -> loading -> playing and supports pause/resume, restart, mute, and screen fullscreen", async () => {
    let resolveLaunch!: () => void;
    const emulator = makeMockEmulator({
      launch: vi.fn(
        () =>
          new Promise<void>((resolve) => {
            resolveLaunch = resolve;
          }),
      ),
    });

    const { result, unmount } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => true,
      }),
    );

    const canvas = document.createElement("canvas");
    const screenElement = document.createElement("div");
    const requestFullscreenMock = vi.fn(async () => undefined);
    Object.defineProperty(screenElement, "requestFullscreen", {
      value: requestFullscreenMock,
      configurable: true,
    });

    result.current.canvasRef.current = canvas;
    result.current.screenRef.current = screenElement;

    let loadPromise!: Promise<void>;
    act(() => {
      loadPromise = result.current.selectFile(makeValidRom("homebrew.sfc"));
    });

    expect(result.current.status).toBe("loading");
    expect(result.current.fileName).toBe("homebrew.sfc");
    expect(result.current.isGameRunning).toBe(false);

    await act(async () => {
      resolveLaunch();
      await loadPromise;
    });

    expect(emulator.launch).toHaveBeenCalledWith(
      expect.objectContaining({ name: "homebrew.sfc" }),
      canvas,
    );
    expect(result.current.status).toBe("playing");
    expect(result.current.isGameRunning).toBe(true);
    expect(document.title).toBe("Jugando · snes-web");

    act(() => {
      result.current.togglePause();
    });
    expect(result.current.status).toBe("paused");
    expect(emulator.pause).toHaveBeenCalledTimes(1);
    expect(document.title).toBe("Pausa · snes-web");

    act(() => {
      result.current.togglePause();
    });
    expect(result.current.status).toBe("playing");
    expect(emulator.resume).toHaveBeenCalledTimes(1);
    expect(document.title).toBe("Jugando · snes-web");

    act(() => {
      result.current.togglePause();
      result.current.restart();
    });
    expect(emulator.restart).toHaveBeenCalledTimes(1);
    expect(result.current.status).toBe("playing");

    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.muted).toBe(true);
    expect(emulator.setMuted).toHaveBeenCalledWith(true);

    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.muted).toBe(false);
    expect(emulator.setMuted).toHaveBeenCalledWith(false);

    await act(async () => {
      await result.current.requestFullscreen();
    });
    expect(requestFullscreenMock).toHaveBeenCalledTimes(1);

    unmount();
    expect(emulator.exit).toHaveBeenCalledTimes(1);
  });

  it("transitions loading -> invalid-file when emulator.launch rejects", async () => {
    const emulator = makeMockEmulator({
      launch: vi.fn(async () => {
        throw new Error("corrupt header");
      }),
    });

    const { result } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => true,
      }),
    );

    result.current.canvasRef.current = document.createElement("canvas");

    await act(async () => {
      await result.current.selectFile(makeValidRom("broken.sfc"));
    });

    expect(result.current.status).toBe("invalid-file");
    expect(document.title).toBe("Archivo no válido · snes-web");
  });

  it("autoloads smw_peach.sfc via fetchRom and launches the emulator", async () => {
    const romBytes = new Uint8Array(512 * KIB);
    const fetchRom = vi.fn(
      async () =>
        new Response(romBytes, {
          status: 200,
          headers: { "Content-Type": "application/octet-stream" },
        }),
    );
    const emulator = makeMockEmulator();

    const { result } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => true,
        fetchRom,
      }),
    );

    const canvas = document.createElement("canvas");
    result.current.canvasRef.current = canvas;

    await act(async () => {
      await result.current.loadDemoRom();
    });

    expect(fetchRom).toHaveBeenCalledWith("/smw_peach.sfc");
    expect(emulator.launch).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "smw_peach.sfc",
        size: 512 * KIB,
      }),
      canvas,
    );
    expect(result.current.status).toBe("playing");
    expect(result.current.fileName).toBe("smw_peach.sfc");
  });

  it("transitions to invalid-file when demo ROM fetch fails", async () => {
    const fetchRom = vi.fn(async () => new Response(null, { status: 404 }));
    const emulator = makeMockEmulator();

    const { result } = renderHook(() =>
      useConsole({
        createEmulator: () => emulator,
        isSupported: () => true,
        fetchRom,
      }),
    );

    result.current.canvasRef.current = document.createElement("canvas");

    await act(async () => {
      await result.current.loadDemoRom();
    });

    expect(emulator.launch).not.toHaveBeenCalled();
    expect(result.current.status).toBe("invalid-file");
  });
});
