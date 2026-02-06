/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  distDir: 'out',
  images: {
    unoptimized: true,
    domains: ['images.unsplash.com', 'cloudinary.com'],
    formats: ['image/webp', 'image/avif'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  eslint: {
    // Don't run ESLint during build to save memory
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Don't fail on TypeScript errors during build
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig

