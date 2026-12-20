import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Static export: images are pre-built to WebP by scripts/images.mjs and chosen with srcset.
  images: { unoptimized: true },
};

export default nextConfig;
