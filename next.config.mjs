/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Disable auto barrel-optimization for lucide-react which breaks in Next 14.2
    optimizePackageImports: [],
  },
  transpilePackages: ["lucide-react", "framer-motion"],
};

export default nextConfig;
