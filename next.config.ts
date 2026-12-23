import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files in ./out: nothing to run on a server.
  output: "export",
  // The static export has no image optimiser; images are served as they are.
  images: { unoptimized: true },
  reactCompiler: true,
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
