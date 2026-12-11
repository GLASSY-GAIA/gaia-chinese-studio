import type { NextConfig } from "next";

/**
 * Set by `npm run build:cloudflare` (the build OpenNext runs for Cloudflare Workers). OpenNext
 * doesn't support Cache Components yet (opennextjs/opennextjs-cloudflare#1318): with it on, every
 * page hangs on Workers. The app has no "use cache" / ISR, so turning it off there only changes
 * how the (fully static) pages are prerendered. Vercel and `next start` keep it on.
 */
const forCloudflare = process.env.GLASSY_GAIA_TARGET === "cloudflare";

const nextConfig: NextConfig = {
  cacheComponents: !forCloudflare,
  // No floating dev badge over the reading canvas.
  devIndicators: false,
  partialPrefetching: !forCloudflare,
  // Native jieba binding stays external to the server bundle.
  serverExternalPackages: ["@node-rs/jieba", "msedge-tts", "ws"],
  // /api/dict reads the bundled zh-vi-core shards from disk.
  outputFileTracingIncludes: {
    "/api/dict": ["./public/dictionaries/zh-vi-core/**/*.json"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
