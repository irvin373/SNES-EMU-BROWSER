interface GlobalAudioSupport {
  WebAssembly?: unknown;
  AudioContext?: unknown;
  webkitAudioContext?: unknown;
}

export function isSupported(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const scope = globalThis as unknown as GlobalAudioSupport;
  const hasWasm =
    typeof scope.WebAssembly === "object" && scope.WebAssembly !== null;
  const hasWebAudio =
    typeof scope.AudioContext === "function" ||
    typeof scope.webkitAudioContext === "function";

  return hasWasm && hasWebAudio;
}
