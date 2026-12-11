import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
