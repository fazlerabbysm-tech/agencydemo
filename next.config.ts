import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  async redirects() {
    return [
      // Redirect retired legacy silos cleanly to the unified Packages & 4 Core Services hub
      // (Never redirects /services/seo, /services/website-maintenance, /services/social-media-management, or /services/paid-ads)
      { source: "/digital-marketing", destination: "/services", permanent: false },
      { source: "/digital-marketing/:path*", destination: "/services", permanent: false },
      { source: "/branding", destination: "/services", permanent: false },
      { source: "/branding/:path*", destination: "/services", permanent: false },
      { source: "/web-development", destination: "/services", permanent: false },
      { source: "/web-development/:path*", destination: "/services", permanent: false },
      { source: "/campaigns", destination: "/services", permanent: false },
      { source: "/campaigns/:path*", destination: "/services", permanent: false },
    ];
  },
};

export default nextConfig;
