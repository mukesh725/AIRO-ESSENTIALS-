/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@airo/ui", "@airo/database"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
