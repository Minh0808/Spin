import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["vongquaymayman.co","krik.vn"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vongquaymayman.co",
        pathname: "/wp-content/themes/twentytwentythree-child/assets/buttons/**",
      },
    ],
  },
};

export default nextConfig;