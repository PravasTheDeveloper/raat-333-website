import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    optimizePackageImports: ["radix-ui", "framer-motion", "@reduxjs/toolkit"],
  },
  images: {
    // Demo images. Add the host of the real artwork here when it is ready.
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos", pathname: "/seed/**" }],
    // Nothing on the site needs more than 1920px, even on high-density screens.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [32, 64, 128, 256, 384],
    qualities: [35, 70],
    // Keep optimised copies for a month instead of four hours.
    minimumCacheTTL: 60 * 60 * 24 * 30,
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
