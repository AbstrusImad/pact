/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: '/pact',
  trailingSlash: true,
};
module.exports = nextConfig;
