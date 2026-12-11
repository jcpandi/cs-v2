import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a plain static copy (used for the shareable preview).
// Static export doesn't support cacheComponents / partialPrefetching or custom headers.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? { output: "export" as const }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        // Belt and braces: tell crawlers not to index anything, even non-HTML assets.
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
            },
          ];
        },
      }),
  images: { unoptimized: true },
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
