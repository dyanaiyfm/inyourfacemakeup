import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // YouTube thumbnails for the lite-embed video page
      { protocol: "https", hostname: "i.ytimg.com" },
      // Sanity image CDN — client uploads from the photo dashboard
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
};

export default nextConfig;
