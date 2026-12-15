import { afterEach, describe, expect, it, vi } from "vitest";
import { isSupported } from "./support";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isSupported", () => {
  it("returns true when WebAssembly and AudioContext are available", () => {
    vi.stubGlobal("WebAssembly", { instantiate: () => Promise.resolve() });
    vi.stubGlobal("AudioContext", class MockAudioContext {});
    vi.stubGlobal("webkitAudioContext", undefined);

    expect(isSupported()).toBe(true);
  });

  it("returns true when WebAssembly and webkitAudioContext are available", () => {
    vi.stubGlobal("WebAssembly", { instantiate: () => Promise.resolve() });
    vi.stubGlobal("AudioContext", undefined);
    vi.stubGlobal("webkitAudioContext", class MockWebkitAudioContext {});

    expect(isSupported()).toBe(true);
  });

  it("returns false when WebAssembly is missing", () => {
    vi.stubGlobal("WebAssembly", undefined);
    vi.stubGlobal("AudioContext", class MockAudioContext {});

    expect(isSupported()).toBe(false);
  });

  it("returns false when both AudioContext and webkitAudioContext are missing", () => {
    vi.stubGlobal("WebAssembly", { instantiate: () => Promise.resolve() });
    vi.stubGlobal("AudioContext", undefined);
    vi.stubGlobal("webkitAudioContext", undefined);

    expect(isSupported()).toBe(false);
  });
});
