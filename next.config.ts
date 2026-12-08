import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images in /public are already resized and compressed to WebP by scripts/process-images.py,
  // so serve them as-is instead of using Vercel's image optimiser.
  images: { unoptimized: true },
};

export default nextConfig;
