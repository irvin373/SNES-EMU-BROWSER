import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const capturedCalls = vi.hoisted(() => ({
  Silkscreen: [] as unknown[][],
  Barlow_Condensed: [] as unknown[][],
}));

vi.mock("next/font/google", () => ({
  Silkscreen: (...args: unknown[]) => {
    capturedCalls.Silkscreen.push(args);
    return { variable: "mock-font-osd" };
  },
  Barlow_Condensed: (...args: unknown[]) => {
    capturedCalls.Barlow_Condensed.push(args);
    return { variable: "mock-font-plate" };
  },
}));

vi.mock("../ui/tokens.css", () => ({}));
vi.mock("./globals.css", () => ({}));

import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("configures Silkscreen (400) as --font-osd and Barlow Condensed (500/600) as --font-plate", () => {
    expect(capturedCalls.Silkscreen).toEqual([
      [
        expect.objectContaining({
          weight: "400",
          variable: "--font-osd",
        }),
      ],
    ]);

    expect(capturedCalls.Barlow_Condensed).toEqual([
      [
        expect.objectContaining({
          weight: ["500", "600"],
          variable: "--font-plate",
        }),
      ],
    ]);
  });

  it("renders html[lang='es'] with both font variables, landing screen title, tokens.css import, and no external Google Fonts links", () => {
    expect(metadata.title).toBe("Sin señal · snes-web");

    const html = renderToStaticMarkup(
      <RootLayout>
        <main>content</main>
      </RootLayout>,
    );

    expect(html).toContain('<html lang="es"');
    expect(html).toContain("mock-font-osd");
    expect(html).toContain("mock-font-plate");
    expect(html).not.toContain("fonts.googleapis.com");

    const layoutSource = readFileSync(
      path.resolve(process.cwd(), "src/app/layout.tsx"),
      "utf8",
    );
    expect(layoutSource).toMatch(/import\s+["'](?:\.\.\/ui\/tokens\.css|@\/ui\/tokens\.css)["']/);
  });
});
