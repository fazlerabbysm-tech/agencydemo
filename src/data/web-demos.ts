export interface WebDemoTemplate {
  slug: string;
  title: string;
  trade: "HVAC" | "Roofing" | "Plumbing" | "Remodeling & Handyman";
  tagline: string;
  image: string;
  highlights: string[];
}

export const WEB_DEMO_TEMPLATES: WebDemoTemplate[] = [
  {
    slug: "hvac",
    title: "Arkdin — HVAC & Air Conditioning",
    trade: "HVAC",
    tagline:
      "High-converting heating, cooling, and emergency AC repair site with instant service booking.",
    image: "/images/professionals/hvac.webp",
    highlights: ["Emergency AC CTA", "Service Area Grid", "Estimate Form"],
  },
  {
    slug: "roofora",
    title: "Roofora — Roofing & Exterior",
    trade: "Roofing",
    tagline:
      "Modern residential & commercial roofing showcase built to capture storm-damage and replacement leads.",
    image: "/images/professionals/roofer.webp",
    highlights: ["Before/After Gallery", "Inspection Form", "Trust Badges"],
  },
  {
    slug: "roofie",
    title: "Roofie — Roof Repair & Replacement",
    trade: "Roofing",
    tagline:
      "Clean, bold roofing contractor layout featuring financing callouts, warranties, and local reviews.",
    image: "/images/professionals/roofer.webp",
    highlights: ["Roofing Calculator CTA", "Project Showcase", "5-Star Reviews"],
  },
  {
    slug: "roofing",
    title: "Gramen — Roofing & Gutters",
    trade: "Roofing",
    tagline:
      "Conversion-engineered roofing and gutter installation site with fast quote request flows.",
    image: "/images/professionals/roofer.webp",
    highlights: ["Multi-Service Cards", "Team & Licensing", "Fast Quote Bar"],
  },
  {
    slug: "plumer",
    title: "Plumer — 24/7 Plumbing & Drain",
    trade: "Plumbing",
    tagline:
      "Urgent-response plumbing template designed for high click-to-call rates and dispatch bookings.",
    image: "/images/professionals/plumber.webp",
    highlights: ["24/7 Dispatch Header", "Drain & Pipe Services", "Click-to-Call"],
  },
  {
    slug: "ploming",
    title: "Ploming — Plumbing & Mechanical",
    trade: "Plumbing",
    tagline:
      "Full-service residential plumbing and water heater website with transparent pricing sections.",
    image: "/images/professionals/plumber.webp",
    highlights: ["Pricing Tiers", "Service Checklist", "Lead Capture Hero"],
  },
  {
    slug: "fixify",
    title: "Fixify — Plumbing & Home Repair",
    trade: "Plumbing",
    tagline:
      "Versatile home repair and plumbing site built for multi-truck local service teams.",
    image: "/images/professionals/plumber.webp",
    highlights: ["Quick Booking", "Guarantee Badges", "FAQ Accordion"],
  },
  {
    slug: "hadiman",
    title: "Hadiman — Renovation & Handyman",
    trade: "Remodeling & Handyman",
    tagline:
      "Clean home remodeling, carpentry, and general contractor site showcasing completed projects.",
    image: "/images/professionals/remodeler.webp",
    highlights: ["Project Portfolio", "Service Categories", "Estimate Request"],
  },
  {
    slug: "kitchnox",
    title: "Kitchnox — Kitchen & Interior Remodeling",
    trade: "Remodeling & Handyman",
    tagline:
      "Luxury kitchen, bath, and interior remodeling showcase designed to attract high-ticket homeowners.",
    image: "/images/professionals/remodeler.webp",
    highlights: ["Design Showcase", "Consultation Funnel", "Material Highlights"],
  },
];

export function getWebDemoBySlug(slug: string): WebDemoTemplate | undefined {
  return WEB_DEMO_TEMPLATES.find((d) => d.slug === slug);
}
