import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

const originalBasePath = process.env.NEXT_PUBLIC_BASE_PATH;

afterEach(() => {
  vi.resetModules();
  if (originalBasePath === undefined) {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
  } else {
    process.env.NEXT_PUBLIC_BASE_PATH = originalBasePath;
  }
});

describe("next.config.ts static export configuration", () => {
  it("configures static export with empty basePath and assetPrefix when NEXT_PUBLIC_BASE_PATH is unset", async () => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    vi.resetModules();
    const { default: nextConfig } = await import("../../next.config");

    expect(nextConfig.output).toBe("export");
    expect(nextConfig.images).toEqual({ unoptimized: true });
    expect(nextConfig.trailingSlash).toBe(true);
    expect(nextConfig.basePath).toBe("");
    expect(nextConfig.assetPrefix).toBe("");
  });

  it("sets basePath and assetPrefix from NEXT_PUBLIC_BASE_PATH", async () => {
    process.env.NEXT_PUBLIC_BASE_PATH = "/SNES-EMU-BROWSER";
    vi.resetModules();
    const { default: nextConfig } = await import("../../next.config");

    expect(nextConfig.basePath).toBe("/SNES-EMU-BROWSER");
    expect(nextConfig.assetPrefix).toBe("/SNES-EMU-BROWSER");
  });

  it("includes an empty public/.nojekyll file for GitHub Pages", () => {
    const nojekyllPath = path.resolve(process.cwd(), "public/.nojekyll");
    expect(existsSync(nojekyllPath)).toBe(true);
    expect(statSync(nojekyllPath).size).toBe(0);
  });
});
