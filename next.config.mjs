/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Ensure proper routing for Vercel
  trailingSlash: false,
  reactStrictMode: true,
}

export default nextConfig
