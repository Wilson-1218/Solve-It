import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components are not supported by the Cloudflare adapter yet.
  // Pages stay statically generated from the catalogue.
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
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
