import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // GSAP/R3F effects run once, like the original production build
  images: { formats: ["image/webp"] },
};

export default nextConfig;
