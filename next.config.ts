import path from "node:path";
import type { NextConfig } from "next";

const projectRoot = path.join(__dirname);

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingExcludes: {
    "*": ["public/copycat-backgrounds/**/*"],
    "/api/video-library/**": ["./public/**/*"],
  },
  outputFileTracingIncludes: {
    "/api/video-library/route": ["./data/cartoon-originals/**/*"],
    "/api/video-library/[id]/route": [
      "./data/cartoon-originals/**/*",
      "./data/cartoon-batch/*.mp4",
    ],
    "/api/video-library/test-artifact/route": [
      "./data/cartoon-originals/test-artifact.mp4",
    ],
  },
};

export default nextConfig;
