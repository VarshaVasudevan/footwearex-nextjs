/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  images: {
    domains: ['fakestoreapi.com', 'via.placeholder.com', 'localhost'],
  },
}

module.exports = nextConfig
