import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // In development the pictures are served as they are, so a file replaced in public shows on
    // the next reload (the optimiser would keep the old one for hours)
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      { protocol: 'https', hostname: 'api.corals.studio' },
      { protocol: 'https', hostname: 'corals.studio' },
    ],
  },
};

export default nextConfig;
