import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@learning-powerup/engine": resolve(root, "../engine/dist/index.js"),
    },
  },
  test: {
    environment: "happy-dom",
  },
});
