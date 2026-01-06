/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['tsx', 'ts'],
  output: 'standalone', // For Docker deployment
}

module.exports = nextConfig

