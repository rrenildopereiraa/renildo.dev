import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/projects", destination: "/project", permanent: true },
      {
        source: "/projects/:slug",
        destination: "/project/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
