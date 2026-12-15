export interface NavServiceItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  isPillar?: boolean;
}

export interface NavServiceGroup {
  title: string;
  items: NavServiceItem[];
}

export const siteConfig = {
  name: "Katella Digital",
  legalName: "Katella Digital — Contractor Growth Agency",
  tagline:
    "Web Development, SEO, PPC & Social Media for Roofers, Plumbers, Electricians, HVAC & Remodeling Contractors",
  description:
    "Experienced growth marketing agency for home remodeling contractors — roofers, plumbers, electricians, HVAC, and general contractors. Led by a former Project Manager at a reputable Missouri-based agency with 30+ remodeling SEO & web dev projects delivered, backed by clear Monthly & 3-Month reporting.",
  url: "https://katella.digital",
  email: "info@katella.digital",
  phone: "+1 657-659-1056",
  phoneHref: "tel:+16576591056",
  whatsappUrl:
    "https://wa.me/16576591056?text=Hi%20Katella%20Digital%2C%20I%27d%20like%20to%20book%20a%20free%20marketing%20consultation.",
  calendlyUrl: "https://calendly.com/katella-info/30min",
  hours: "Mon–Fri · 9 AM – 6 PM PST",
  address: {
    street: "1660 W Palm Ln",
    city: "Anaheim",
    region: "CA",
    postalCode: "92802",
    country: "United States",
    short: "1660 W Palm Ln, Anaheim, CA 92802",
  },
  geo: {
    latitude: 33.8323,
    longitude: -117.9412,
  },
  serviceAreas: [
    "Anaheim",
    "Irvine",
    "Newport Beach",
    "Costa Mesa",
    "Orange County",
    "Los Angeles",
    "San Diego",
  ],
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "YouTube", href: "#" },
  ] as readonly { label: string; href: string }[],
} as const;

export const serviceMegaMenu: NavServiceGroup[] = [
  {
    title: "Monthly Growth Packages",
    items: [
      {
        label: "Launch Plan — $1,250 / mo",
        href: "/packages",
        description: "New Contractor Website + SEO + Maintenance + Social",
        badge: "No Website",
        isPillar: true,
      },
      {
        label: "Growth Plan — $1,000 / mo",
        href: "/packages",
        description: "SEO + Website Maintenance + Social Media (Pilot)",
        badge: "Pilot",
        isPillar: true,
      },
      {
        label: "Scale Plan — $2,500 / mo",
        href: "/packages",
        description: "Everything in Growth + Google & Social Media Ads",
        badge: "Full + Ads",
        isPillar: true,
      },
      {
        label: "Custom Plan + Free Consultation",
        href: "/packages#package-quote-form",
        description: "Pick any individual service tailored to your business",
      },
    ],
  },
  {
    title: "4 Core Services",
    items: [
      {
        label: "SEO & Local Search",
        href: "/services/seo",
        description: "Google Search, Google Maps & AI Search visibility",
      },
      {
        label: "Website Design & Maintenance",
        href: "/services/website-maintenance",
        description: "New contractor websites + monthly care & speed updates",
      },
      {
        label: "Social Media Management",
        href: "/services/social-media-management",
        description: "Before/after project showcases, reels & brand authority",
      },
      {
        label: "Google & Social Media Ads",
        href: "/services/paid-ads",
        description: "Google Search Ads + Facebook & Instagram lead campaigns",
      },
    ],
  },
];

export const footerAgencyLinks = [
  { label: "Packages & Pricing", href: "/packages" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Free Consultation", href: "/contact" },
];

export const footerServiceLinks = [
  { label: "SEO & Local Search", href: "/services/seo" },
  { label: "Website Design & Maintenance", href: "/services/website-maintenance" },
  { label: "Social Media Management", href: "/services/social-media-management" },
  { label: "Google & Social Media Ads", href: "/services/paid-ads" },
  { label: "Compare All 3 Packages", href: "/packages" },
];
