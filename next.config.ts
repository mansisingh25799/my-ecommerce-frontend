import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      //{ protocol: 'https', hostname: '**.myntassets.com', pathname: '/**' },
      //{ protocol: 'https', hostname: '**.myntra.com', pathname: '/**' },
      //{ protocol: 'http', hostname: '127.0.0.1',port: '8000', pathname: '/**' },
      //{ protocol: 'http', hostname: 'localhost',port: '8000', pathname: '/**' },
      { protocol: 'https', hostname: 'assets.myntassets.com', pathname: '/**' }
    ],
  },
};

module.exports = nextConfig;


export default nextConfig;
