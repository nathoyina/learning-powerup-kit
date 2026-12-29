import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const sdkRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const engineRoot = resolve(sdkRoot, "../engine");

if (existsSync(resolve(engineRoot, "package.json"))) {
  const result = spawnSync("pnpm", ["--filter", "@learning-powerup/engine", "build"], {
    cwd: resolve(sdkRoot, "../.."),
    stdio: "inherit",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
