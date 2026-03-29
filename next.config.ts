import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Capacitor — produces an `out/` folder served by the native app
  output: "export",
  images: {
    // next/image optimization requires a server; with static export we serve images as-is
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
