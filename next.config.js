/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  reactStrictMode: false,
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  // webpack: (config, { dev }) => {
  //   if (dev) {
  //     config.infrastructureLogging = { level: "none" }; // Log only errors
  //   }
  //   config.resolve.alias.canvas = false;
  //   return config;
  // },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/account/dashboard",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/account/dashboard",
      },
      {
        source: "/:tenant/login/:path*",
        destination: "/:tenant/login/:path*",
      },
      {
        source: "/:tenant/signup/:path*",
        destination: "/:tenant/signup/:path*",
      },
      {
        source: "/:tenant/user/:path*",
        destination: "/:tenant/user/:path*",
      },
      {
        source: "/:tenant/viewall/:path*",
        destination: "/:tenant/viewall/:path*",
      },
      {
        source: "/:tenant/:space/rooms/:room/:path*",
        destination: "/:tenant/:space/:room/:path*",
      },
      {
        source: `/:tenant/:space/:path*`,
        destination: "/:tenant/:space/room/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
