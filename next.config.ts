import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // The portraits ship as pre-optimized WebP files.
  images: { unoptimized: true },
};
export default nextConfig;
