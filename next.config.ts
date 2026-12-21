import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Type errors must fail the build - a suppressed error previously let the
  // canonical-tag defect ship. Run `bun run typecheck` locally before pushing.
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
  // Pin the project root. On the owner's machine a parent folder also holds a
  // bun.lock, and without this Next.js guesses the wrong workspace root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
