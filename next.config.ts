import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared 70-language engine ships TypeScript sources (packages/global-i18n-70).
  transpilePackages: ["global-i18n-70"],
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
