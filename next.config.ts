import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    async rewrites() {
    return [
      {
        source: '/start_ue',
        destination: 'http://127.0.0.1:5000/start_ue',
      },
      {
        source: '/ping/:path*',
        destination: 'http://127.0.0.1:5000/ping/:path*',
      },
      {
        source: '/download_file/:path*',
        destination: 'http://127.0.0.1:5000/download_file/:path*',
      },
    ];
  }
};

export default nextConfig;
