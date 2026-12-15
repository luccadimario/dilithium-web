import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',

  images: {
    unoptimized: true,
  },

  // Staging builds (SITE_ENV=staging, see deploy:staging) tell search engines
  // not to index them, so they never compete with dilithiumcoin.com.
  async headers() {
    if (process.env.SITE_ENV !== 'staging') return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },

};

export default nextConfig;
