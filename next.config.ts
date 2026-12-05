import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Operator UI is fully request-time (auth cookie + API). Keep Cache Components off
  // so layouts can read cookies without Suspense boilerplate on every screen.
};

export default nextConfig;
