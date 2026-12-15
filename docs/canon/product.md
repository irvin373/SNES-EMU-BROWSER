# Product

- **What the app does (one paragraph):** `snes-web` is a public, non-commercial, single-use demo that runs a Super Nintendo ROM entirely client-side in the browser. It is a Next.js page that embeds an existing emulator (Nostalgist.js with the `snes9x` core): the user drops a ROM file from their own device and plays immediately, with nothing to install and no account.
- **Who uses it (roles):** Visitor (developers, recruiters, ROM-hack fans viewing the demo) and Irvin as author. No accounts, no roles.
- **The main action a user comes to do:** Load a ROM (first target: `smw_peach.sfc`) and play it with keyboard or gamepad.
- **What it must never do:** Upload the ROM or any user data to a server; commit, bundle or deploy a ROM file; collect analytics or personal data; be used commercially (Snes9x license).
- **Platforms:** Desktop browsers only (keyboard + Gamepad API).
- **Locales:** UI in Spanish (`es`) only. Code, docs, issues and PRs in English.
- **Legal:** No legal disclaimer on the page (Irvin, 2026-12-15: single-use demo). No backend, no cookies, no data collected.
- **Glossary:** ROM — the game file (`.sfc`/`.smc`) chosen by the user; core — the emulator engine (`snes9x`) run by Nostalgist.js.
