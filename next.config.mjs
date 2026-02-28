// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Use environment variable for API URL with fallback for local development
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: process.env.NODE_ENV === 'production' 
          ? 'https://dini-next-4.onrender.com/api/:path*'
          : 'http://localhost:5000/api/:path*'
      },
    ];
  },
  // Enable standalone output for better performance on Render
  output: 'standalone',
};

export default nextConfig;
