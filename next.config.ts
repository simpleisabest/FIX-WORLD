import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/zh-Hans", destination: "/zh-CN", permanent: true },
      { source: "/zh-Hant", destination: "/zh-TW", permanent: true },
    ];
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
