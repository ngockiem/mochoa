import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGhPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
    imageSizes: [48, 64, 96, 128, 256, 384],
    qualities: [70, 75, 80, 85],
    ...(isGhPages
      ? {
          loader: "custom",
          loaderFile: "./lib/gh-pages-image-loader.ts",
        }
      : {}),
  },
};

export default nextConfig;
