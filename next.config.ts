import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
