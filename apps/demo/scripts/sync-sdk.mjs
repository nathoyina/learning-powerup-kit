import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const demoRoot = resolve(here, "..");
const builtSdk = resolve(demoRoot, "../../packages/sdk/dist/index.js");
const vendorDir = resolve(demoRoot, "src/vendor");
const vendorSdk = resolve(vendorDir, "learning-powerup-sdk.js");

mkdirSync(vendorDir, { recursive: true });

if (existsSync(builtSdk)) {
  copyFileSync(builtSdk, vendorSdk);
  process.stdout.write("Synced bundled Learning Power-up SDK into the Star Dash demo.\n");
} else if (!existsSync(vendorSdk)) {
  throw new Error("Bundled SDK is missing. Build @nathonanana/learning-powerup-sdk first.");
}
