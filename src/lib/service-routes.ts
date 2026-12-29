export type SiloKey = "services";

export interface ServiceRouteMeta {
  slug: string;
  silo: SiloKey;
  siloLabel: string;
  siloPath: string;
  path: string;
  label: string;
  shortTitle: string;
  isPillar: boolean;
  crossLinks: string[];
  guideSlugs: string[];
}

export const SERVICE_ROUTES: ServiceRouteMeta[] = [
  {
    slug: "seo",
    silo: "services",
    siloLabel: "Core Services",
    siloPath: "/services",
    path: "/services/seo",
    label: "SEO & Local Search",
    shortTitle: "SEO & Local Search",
    isPillar: true,
    crossLinks: [
      "/services/website-development",
      "/services/paid-ads",
      "/services/social-media-management",
    ],
    guideSlugs: [
      "california-local-seo-google-maps-playbook",
      "seo-vs-google-ads-where-to-spend-first",
      "structured-data-for-ai-and-modern-seo",
    ],
  },
  {
    slug: "website-development",
    silo: "services",
    siloLabel: "Core Services",
    siloPath: "/services",
    path: "/services/website-development",
    label: "Website Development",
    shortTitle: "Website Development",
    isPillar: true,
    crossLinks: [
      "/services/seo",
      "/services/social-media-management",
      "/services/paid-ads",
    ],
    guideSlugs: [
      "high-converting-landing-page-anatomy",
      "conversion-tracking-google-analytics-4-guide",
      "structured-data-for-ai-and-modern-seo",
    ],
  },
  {
    slug: "social-media-management",
    silo: "services",
    siloLabel: "Core Services",
    siloPath: "/services",
    path: "/services/social-media-management",
    label: "Social Media Management",
    shortTitle: "Social Media Management",
    isPillar: true,
    crossLinks: [
      "/services/paid-ads",
      "/services/seo",
      "/services/website-development",
    ],
    guideSlugs: [
      "performance-creative-that-actually-converts",
      "california-digital-marketing-trends-2026",
      "brand-positioning-before-scaling-paid-ads",
    ],
  },
  {
    slug: "paid-ads",
    silo: "services",
    siloLabel: "Core Services",
    siloPath: "/services",
    path: "/services/paid-ads",
    label: "Google & Social Media Ads",
    shortTitle: "Google & Social Ads",
    isPillar: true,
    crossLinks: [
      "/services/seo",
      "/services/website-development",
      "/services/social-media-management",
    ],
    guideSlugs: [
      "california-google-ads-cpc-benchmarks-budget-guide",
      "seo-vs-google-ads-where-to-spend-first",
      "conversion-tracking-google-analytics-4-guide",
    ],
  },
];

const LEGACY_SLUG_MAP: Record<string, string> = {
  "local-seo": "seo",
  "ai-search-geo": "seo",
  "content-marketing": "seo",
  "digital-marketing": "seo",
  "google-ads": "paid-ads",
  "performance-marketing": "paid-ads",
  "advertising-campaigns": "paid-ads",
  "web-app-dev": "website-development",
  "ui-ux": "website-development",
  "ecommerce-development": "website-development",
  "web-applications": "website-development",
  "mobile-app-development": "website-development",
  "brand-strategy-identity": "social-media-management",
  "brand-strategy": "social-media-management",
  "brand-identity": "social-media-management",
  "logo-design": "social-media-management",
  "motion-graphics": "social-media-management",
  "video-production": "social-media-management",
  "crm-automation": "website-development",
  "website-maintenance": "website-development",
};

export function getRouteBySlug(slug: string): ServiceRouteMeta | undefined {
  const direct = SERVICE_ROUTES.find((r) => r.slug === slug);
  if (direct) return direct;
  const mapped = LEGACY_SLUG_MAP[slug];
  if (mapped) return SERVICE_ROUTES.find((r) => r.slug === mapped);
  return undefined;
}

export function getRouteByPath(path: string): ServiceRouteMeta | undefined {
  const clean = path.replace(/\/+$/, "") || "/";
  return SERVICE_ROUTES.find((r) => r.path === clean);
}

export function getSiloRoutes(silo: SiloKey): ServiceRouteMeta[] {
  return SERVICE_ROUTES.filter((r) => r.silo === silo);
}
