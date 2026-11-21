import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // Avoid double-compressing remote CDN images through local Node.js proxy in dev mode
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
