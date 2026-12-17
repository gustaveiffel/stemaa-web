import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Use static export for Cloudflare Pages
  output: 'export',
  images: {
    unoptimized: true,
  },
  // API routes live in functions/ (Cloudflare Pages Functions).
  trailingSlash: false,
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
