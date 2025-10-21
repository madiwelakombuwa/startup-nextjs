/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
    ],
  },
  // Cloudflare Pages configuration
  output: 'export',
  trailingSlash: true,
};

module.exports = nextConfig;
