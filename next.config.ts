import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Posters, cast photos and film stills come straight from TMDB's CDN in ready-made sizes
    // (see the loader), so Vercel's image optimizer is never used: no billed transformations.
    // With no remotePatterns, /_next/image also refuses TMDB URLs if anyone requests it directly.
    loader: "custom",
    loaderFile: "./src/lib/tmdb-image-loader.ts",
  },
};

export default nextConfig;
