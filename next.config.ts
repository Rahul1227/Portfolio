import type { NextConfig } from 'next';

// React's development debugger reconstructs server stacks with eval.
// Production keeps the stricter policy.
const scriptPolicy = process.env.NODE_ENV === 'development'
  ? "'self' 'unsafe-inline' 'unsafe-eval'"
  : "'self' 'unsafe-inline'";

const pagesBuild = process.env.GITHUB_PAGES_BUILD === '1';

const nextConfig: NextConfig = {
  ...(pagesBuild && {
    output: 'export',
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
    trailingSlash: true,
  }),
  // Keep production audits independent of a running development server.
  distDir: process.env.PORTFOLIO_AUDIT_BUILD === '1' ? '.next-audit' : '.next',
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: pagesBuild,
    // Prefer the faster encoder for the portrait's first uncached request.
    formats: ['image/webp', 'image/avif'],
    // Avoid rounding small-screen hero requests up to the default 640px minimum.
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  ...(!pagesBuild && {
    async headers() {
      return [{
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Content-Security-Policy', value: `default-src 'self'; script-src ${scriptPolicy}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` },
        ],
      }];
    },
  }),
};
export default nextConfig;
