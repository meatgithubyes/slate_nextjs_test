import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/old-page',
          destination: '/ssr',
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Custom-Header',
            value: 'Slate-Test',
          },
          {
            key: 'X-Middleware-Timestamp',
            value: new Date().toISOString(),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
