import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Turbopack panics on Hebrew/Unicode path chars — explicitly set root
  // to the project dir to override the inferred (broken) workspace root.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
