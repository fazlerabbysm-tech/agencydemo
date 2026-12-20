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
  legalName: "Katella Digital Marketing Agency",
  tagline: "Top Contractor Digital Marketing Agency in Orange County, California",
  description:
    "Best digital marketing agency in Orange County, California for contractors. Proven SEO, web design, social media & ads to win local homeowner leads.",
  url: "https://katelladigital.com",
  email: "info@katelladigital.com",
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
    { label: "Facebook", href: "https://www.facebook.com/Itskatelladigital/" },
    { label: "Instagram", href: "https://www.instagram.com/itskatelladigital" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/katella-digital/" },
    { label: "X", href: "https://x.com/KatellaDigital" },
  ] as readonly { label: string; href: string }[],
} as const;

export const serviceMegaMenu: NavServiceGroup[] = [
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
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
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
