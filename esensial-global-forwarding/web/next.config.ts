import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Root layout lives under [lang], so unmatched URLs need a global 404.
    globalNotFound: true,
  },
  output: "standalone",
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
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
