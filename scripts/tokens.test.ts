import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

interface ValueToken {
  name: string;
  value?: string;
  family?: string;
}

interface TokensDocument {
  colors: Array<{ name: string; value: string }>;
  typography: ValueToken[];
  spacing: Array<{ name: string; value: string }>;
  radius: Array<{ name: string; value: string }>;
  shadow: Array<{ name: string; value: string }>;
  effects: Array<{ name: string; value: string }>;
}

const repoRoot = process.cwd();
const tokensJsonPath = path.resolve(repoRoot, "docs/design/system/tokens.json");
const tokensScriptPath = path.resolve(repoRoot, "scripts/tokens.mjs");
const generatedCssPath = path.resolve(repoRoot, "src/ui/tokens.css");

describe("scripts/tokens.mjs", () => {
  it("generates src/ui/tokens.css with all design tokens from tokens.json", () => {
    execFileSync(process.execPath, [tokensScriptPath], { cwd: repoRoot });

    const tokens: TokensDocument = JSON.parse(readFileSync(tokensJsonPath, "utf8"));
    const css = readFileSync(generatedCssPath, "utf8");

    expect(css).toContain(":root {");

    for (const color of tokens.colors) {
      expect(css).toContain(`--color-${color.name}: ${color.value};`);
    }

    const directGroups = [
      tokens.typography.filter((token): token is { name: string; value: string } => typeof token.value === "string"),
      tokens.spacing,
      tokens.radius,
      tokens.shadow,
      tokens.effects,
    ];

    for (const group of directGroups) {
      for (const token of group) {
        expect(css).toContain(`--${token.name}: ${token.value};`);
      }
    }

    expect(css).not.toContain("undefined");
  });
});
