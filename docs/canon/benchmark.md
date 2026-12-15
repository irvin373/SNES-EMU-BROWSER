# Benchmark

Comparable apps and reusable emulator projects studied in discovery (2026-12-15). Approved with the MVP.

## Comparable apps

| App | What it does well | What it does badly | Copy | Avoid |
|---|---|---|---|---|
| EmulatorJS | Complete in-browser UI (menu, save states, gamepad, many systems) | GPL-3.0; global-script setup, heavy and hard to wrap cleanly in React | Save states, gamepad support | Bloated menu UI for a single-system demo |
| webretro | RetroArch in the browser, ROM via query params, embed API | Full RetroArch UI, not app-like | Simple "drop a ROM and play" | Exposing RetroArch menus |
| Desktop emulators (Snes9x, bsnes, RetroArch) | Accuracy, performance, shaders | Install required; nothing to share by link | Keyboard/gamepad mapping defaults | Install friction |

## Reusable emulator cores (candidates)

| Project | License | Integration | Notes |
|---|---|---|---|
| **Chosen:** Nostalgist.js (`nostalgist` on npm) | MIT (library); core keeps its own license | Programmatic JS/TS API: launch a core with a ROM on a canvas | Runs RetroArch Emscripten cores (e.g. `snes9x`); by default fetches cores from jsDelivr, can be self-hosted |
| EmulatorJS (`@emulatorjs/core-snes9x`) | GPL-3.0 | Global config + loader script, own UI | Most features out of the box |
| snes9x2005 WASM builds | Snes9x license | Low-level, build it yourself | Leanest, most work |

Snes9x core license: free for non-commercial use only. Compatible with this project (public, non-commercial demo); it would block any later monetization.

Our difference, in one sentence: open a link, drop your ROM and play instantly in the browser — nothing to install, no account, and the ROM never leaves your device.

Sources: npmjs.com/package/@emulatorjs/core-snes9x, github.com/EmulatorJS/EmulatorJS, nostalgist.js.org, github.com/nekocode/webretro, docs.libretro.com/development/licenses, en.wikipedia.org/wiki/Snes9x
