import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs", "iife"],
  globalName: "LearningPowerUp",
  dts: false,
  sourcemap: true,
  clean: true,
  minify: false,
  splitting: false,
  outExtension({ format }) {
    if (format === "cjs") return { js: ".cjs" };
    if (format === "iife") return { js: ".umd.js" };
    return { js: ".js" };
  },
  noExternal: ["@learning-powerup/engine"],
  esbuildOptions(options) {
    options.alias = {
      "@learning-powerup/engine": new URL("../engine/dist/index.js", import.meta.url).pathname,
    };
  },
});
