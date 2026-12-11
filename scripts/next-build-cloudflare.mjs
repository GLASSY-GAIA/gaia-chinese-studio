// `next build` for the Cloudflare Workers deploy (run by OpenNext via open-next.config.ts).
// Sets GLASSY_GAIA_TARGET so next.config.ts can switch off what OpenNext doesn't support yet.
import { spawnSync } from "node:child_process";

const r = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, GLASSY_GAIA_TARGET: "cloudflare" },
});
process.exit(r.status ?? 1);
