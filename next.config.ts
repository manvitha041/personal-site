import type { NextConfig } from "next";

// ADR 0001: static export, deployed to Netlify as plain files.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // One 404 page for the two root layouts (English and /de).
  experimental: { globalNotFound: true },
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
