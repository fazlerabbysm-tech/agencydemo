import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  async redirects() {
    return [
      // Redirect retired legacy silos cleanly to the unified Packages & 4 Core Services hub
      { source: "/digital-marketing", destination: "/services", permanent: false },
      { source: "/digital-marketing/:path*", destination: "/services", permanent: false },
      { source: "/branding", destination: "/services", permanent: false },
      { source: "/branding/:path*", destination: "/services", permanent: false },
      { source: "/web-development", destination: "/services", permanent: false },
      { source: "/web-development/:path*", destination: "/services", permanent: false },
      { source: "/campaigns", destination: "/services", permanent: false },
      { source: "/campaigns/:path*", destination: "/services", permanent: false },

      // Redirect retired portfolio & case-study routes cleanly to Packages
      { source: "/portfolio", destination: "/packages", permanent: false },
      { source: "/portfolio/:path*", destination: "/packages", permanent: false },
      { source: "/case-studies", destination: "/packages", permanent: false },
      { source: "/case-studies/:path*", destination: "/packages", permanent: false },
      { source: "/services/website-maintenance", destination: "/services/website-development", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/demos/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/preview/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

export default nextConfig;
