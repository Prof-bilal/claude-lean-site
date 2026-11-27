import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repo>; set BASE_PATH=/claude-lean when building for it.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
