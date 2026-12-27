import type { NextConfig } from "next";
import path from "path";

const repoName = "REPOSITORY"; 
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
      }
    : {
        output: "standalone",
      }),
  // Parent folder has its own package-lock.json; pin Turbopack to this app.
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    unoptimized: isPages,
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default nextConfig;
