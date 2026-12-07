import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The app has no ISR/revalidation, so prerendered pages are served straight from static assets.
// No R2 bucket or KV namespace to create before the first deploy.
const config = {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // Next build with the Cloudflare tweaks in next.config.ts (see scripts/next-build-cloudflare.mjs).
  buildCommand: "npm run build:cloudflare",
};

export default config;
