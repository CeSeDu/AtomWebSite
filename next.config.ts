import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com", // <-- İŞTE İZİN VERDİĞİMİZ SİTE
      },
    ],
  },
};

export default nextConfig;