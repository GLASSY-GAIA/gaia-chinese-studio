import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Optional long BGM file dropped into public/audio by the owner. Detected at build time so the
// browser never probes for a file that is not there (no 404s in the console).
const BGM_AUTO = ["bgm.mp3", "ghibli-bgm.mp3"].filter((f) => fs.existsSync(path.join(process.cwd(), "public", "audio", f))).map((f) => `/audio/${f}`);

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BGM_AUTO: BGM_AUTO.join(",") },
  cacheComponents: true,
  // No floating dev badge over the reading canvas.
  devIndicators: false,
  partialPrefetching: true,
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
