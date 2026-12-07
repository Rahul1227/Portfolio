import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // The portraits ship as pre-optimized WebP files.
  images: { unoptimized: true },
};
export default nextConfig;
