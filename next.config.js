/** @type {import('next').NextConfig} */
const path = require("path");
const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  sw: "service-worker.js",
  // scope: "/",
  //fallbacks: {
  //  document: '/~offline', // if you want to fallback to a custom page rather than /_offline
  //  image: '/static/images/fallback.png', // if you want to fallback to a custom image
  //}
});

const nextConfig = {
  reactStrictMode: false,
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  // added for rerender prevent after css change
  webpack: (config, { dev, isServer }) => {
    // Optimize CSS handling
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          ...config.optimization?.splitChunks,
          cacheGroups: {
            ...config.optimization?.splitChunks?.cacheGroups,
            styles: {
              name: "styles",
              test: /\.(css|scss)$/,
              chunks: "all",
              enforce: true,
            },
          },
        },
      };
    }
    return config;
  },
  // ended for rerender prevent after css change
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
      {
        source: "/:tenant/:space",
        destination: "/:tenant/:space/participants",
        permanent: true,
        has: [
          {
            type: "query",
            key: "account",
            value: "false",
          },
        ],
      },
      {
        source: "/:tenant/:space/rooms/:room",
        destination: "/:tenant/:space/rooms/:room/participants",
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
      ...rewriteTenantPages(),
      ...rewriteHubPages(),
      ...mapSpaceAndRoomToSameRoute(),
    ];
  },
};

// We have to manually map even though the source and destination is same because these pages gets considered as dynamic space slug
function rewriteTenantPages() {
  const pages = ["login", "signup", "user", "map", "viewall"];
  return pages.map((page) => ({
    source: `/:tenant/${page}/:path*`,
    destination: `/:tenant/${page}/:path*`,
  }));
}

// We are maintaining different sets of file only for the hub
function rewriteHubPages() {
  const pages = ["participants", "participants/:profile", "blogs", "archive"];
  return pages.map((page) => ({
    source: `/:tenant/home/${page}`,
    destination: `/:tenant/home/room/home/${page}`,
  }));
}

// Mapping the space level pages and room level pages to the same instance
function mapSpaceAndRoomToSameRoute() {
  return [
    {
      source: "/:tenant/:space/rooms/:room/:path*",
      destination: "/:tenant/:space/:room/:path*",
    },
    {
      source: "/:tenant/:space/:path+",
      destination: "/:tenant/:space/room/:path*",
    },
  ];
}

module.exports = withPWA(nextConfig);
