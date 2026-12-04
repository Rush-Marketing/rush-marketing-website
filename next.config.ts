import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 voor de teamportretten, 75 voor de rest.
    qualities: [75, 90],
  },
};

export default nextConfig;
