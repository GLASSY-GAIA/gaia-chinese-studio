import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // No floating dev badge over the reading canvas.
  devIndicators: false,
  partialPrefetching: true,
  // Native jieba binding stays external to the server bundle.
  serverExternalPackages: ["@node-rs/jieba", "msedge-tts", "ws"],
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
