/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
  async rewrites() {
    return [
      {
        source: "/:tenant/:space/rooms/:room/:path*",
        destination: `/:tenant/:space/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
