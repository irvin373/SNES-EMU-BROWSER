import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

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
  test: {
    environment: "jsdom",
    exclude: ["node_modules/**", "e2e/**", ".next/**", "out/**"],
  },
});
