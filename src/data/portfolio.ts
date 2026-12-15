export interface ContractorProject {
  slug: string;
  title: string;
  trade: string;
  subtitle: string;
  heroImage: string;
  timeline: string;
  services: string[];
  headlineMetric: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  execution: string[];
  reportingSummary: string;
}

export const contractorProjects: ContractorProject[] = [
  {
    slug: "summit-roofing-restoration",
    title: "Summit Roofing & Restoration",
    trade: "Roofing Contractor",
    subtitle:
      "Full website rebuild, local Google Maps SEO, and Google Search PPC delivering steady roof replacement estimates.",
    heroImage: "/images/portfolio-apex-solar.webp",
    timeline: "3-Month Sprint",
    services: ["Web Development", "Local SEO", "Google PPC"],
    headlineMetric: "+215% Estimate Requests",
    metrics: [
      { value: "+215%", label: "Booked roof inspections in 90 days" },
      { value: "Top 3", label: "Google Maps Pack across 5 service cities" },
      { value: "$48", label: "Average cost per qualified homeowner call" },
    ],
    challenge:
      "Summit Roofing relied on expensive shared lead aggregators and had a slow, outdated site that failed to convert storm-season homeowners on mobile.",
    execution: [
      "Engineered a sub-second mobile-first website with instant roof-inspection booking and before/after project galleries.",
      "Overhauled Google Business Profile categories, local service-area pages, and review generation workflows.",
      "Launched exact-match Google Search Ads with strict negative keyword filtering and tracked phone lines.",
    ],
    reportingSummary:
      "Delivered monthly call-attribution scorecards and a 3-month ROI review showing exact revenue per closed roof.",
  },
  {
    slug: "apex-hvac-plumbing",
    title: "Apex Mechanical HVAC & Plumbing",
    trade: "HVAC & Plumbing",
    subtitle:
      "24/7 emergency service web conversion engine paired with Local SEO and Google Ads for year-round dispatch.",
    heroImage: "/images/service-local-seo.webp",
    timeline: "3-Month Growth",
    services: ["Web Development", "Local SEO", "PPC & Social"],
    headlineMetric: "3.8x Booked Dispatch Calls",
    metrics: [
      { value: "3.8x", label: "Increase in booked HVAC & plumbing calls" },
      { value: "1.1s", label: "Mobile page load speed for urgent searches" },
      { value: "90 Days", label: "From Pilot launch to full-calendar dispatch" },
    ],
    challenge:
      "Homeowners searching for emergency AC repair or water heater replacement were bouncing from a cluttered website and calling competitors in the Map Pack.",
    execution: [
      "Built sticky click-to-call mobile landing pages tailored separately for HVAC repair, installation, and plumbing.",
      "Optimized local citations, service-area schema, and Google Maps authority for high-intent 'near me' queries.",
      "Paired Google Search PPC with Meta retargeting showcasing 5-star homeowner reviews and seasonal tune-up offers.",
    ],
    reportingSummary:
      "Provided transparent monthly cost-per-call breakdowns and quarterly 3-month budget reallocation plans.",
  },
  {
    slug: "voltcraft-electrical-remodel",
    title: "VoltCraft Electrical & Smart Home",
    trade: "Electrical Contractor",
    subtitle:
      "Brand-aligned web presence, panel-upgrade SEO, and social media showcases winning high-ticket residential jobs.",
    heroImage: "/images/service-web-app-dev.webp",
    timeline: "Monthly + 3-Mo Review",
    services: ["Web Development", "Local SEO", "Social Media"],
    headlineMetric: "Top 3 Maps in 6 Cities",
    metrics: [
      { value: "6 Cities", label: "Page-one Google & Maps rankings" },
      { value: "2.9x", label: "Growth in EV charger & panel upgrade quotes" },
      { value: "100%", label: "Done-for-you monthly social & web care" },
    ],
    challenge:
      "VoltCraft had strong word-of-mouth craftsmanship but zero consistent social presence and no dedicated pages for high-margin EV chargers and whole-home rewiring.",
    execution: [
      "Created dedicated service pages for EV charger installation, main panel upgrades, and recessed lighting remodels.",
      "Turned job-site photos into clean weekly Instagram and Facebook reels highlighting licensed craftsmanship.",
      "Maintained monthly site speed, security, and fresh project uploads without pulling electricians off job sites.",
    ],
    reportingSummary:
      "Monthly visibility scorecards + 90-day strategic roadmap expanding into commercial electrical tenders.",
  },
  {
    slug: "heartland-remodeling-track-record",
    title: "Midwest Remodeling Track Record (30+ Projects)",
    trade: "Kitchen, Bath & General Remodeling",
    subtitle:
      "30+ remodeling SEO & web development projects managed by our founder as Project Manager at a reputable Missouri agency.",
    heroImage: "/images/portfolio-aurora-ecommerce.webp",
    timeline: "30+ Projects Led",
    services: ["Project Management", "Remodeling SEO", "Web Development"],
    headlineMetric: "30+ Projects Managed",
    metrics: [
      { value: "30+", label: "Remodeling SEO & web dev projects delivered" },
      { value: "Missouri", label: "Agency PM leadership background" },
      { value: "100%", label: "Battle-tested home-service growth systems" },
    ],
    challenge:
      "Home remodeling contractors across Missouri and the Midwest needed an experienced partner who understood long sales cycles, high-ticket estimates, and local trust.",
    execution: [
      "Led end-to-end project delivery across 30+ kitchen, bath, roofing, and exterior remodeling engagements at a reputable Missouri agency.",
      "Standardized mobile-first contractor web architecture, Google Maps local authority, and call-tracked lead funnels.",
      "Built the exact 1-month and 3-month transparent reporting cadence we now bring to every Katella Digital partner.",
    ],
    reportingSummary:
      "Every Katella Digital client benefits directly from the systems refined across 30+ real remodeling campaigns.",
  },
];

export function getContractorProjectBySlug(
  slug: string
): ContractorProject | undefined {
  return contractorProjects.find((p) => p.slug === slug);
}
