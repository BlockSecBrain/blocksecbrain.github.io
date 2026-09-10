import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Type errors must fail the build - a suppressed error previously let the
  // canonical-tag defect ship. Run `bunx tsc --noEmit` locally before pushing.
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
};

export default nextConfig;
