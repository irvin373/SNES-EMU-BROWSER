import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: "virtual-generated-tokens-css",
      enforce: "pre",
      resolveId(source) {
        if (source.endsWith("/ui/tokens.css")) {
          return "\0virtual:tokens.css";
        }
        return null;
      },
      load(id) {
        if (id === "\0virtual:tokens.css") {
          return "";
        }
        return null;
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    exclude: ["node_modules/**", "e2e/**", ".next/**", "out/**"],
  },
});
