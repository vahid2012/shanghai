/** @type {import('next').NextConfig} */
const nextConfig = {
  // The current site is content-led and has no App Router route handlers.
  // Static export keeps hosting on Cloudflare Pages without a server adapter.
  output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    // Cloudflare Pages serves the exported files; Next's image optimizer
    // requires a server runtime, so use the source images as-is for this test.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

module.exports = nextConfig;
