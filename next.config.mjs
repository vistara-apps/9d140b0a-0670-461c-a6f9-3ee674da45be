/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    return config;
  },
  // Disable static optimization to prevent prerendering issues with wagmi
  serverExternalPackages: ['@coinbase/onchainkit', 'wagmi', 'viem'],
  // Disable static generation for SPA-like behavior
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
