export interface GrowthPackage {
  id: "growth-plan" | "scale-plan" | "launch-plan";
  badge: string;
  audienceTag: string;
  name: string;
  tagline: string;
  startingPrice: string;
  priceSublabel: string;
  commitmentNote: string;
  featured?: boolean;
  includedServiceSlugs: CoreServiceSlug[];
  features: string[];
  ctaLabel: string;
  contactOptionValue: string;
}

export type CoreServiceSlug =
  | "seo"
  | "website-maintenance"
  | "social-media-management"
  | "paid-ads";

export interface CoreServiceDetail {
  slug: CoreServiceSlug;
  no: string;
  name: string;
  shortTitle: string;
  path: `/services/${CoreServiceSlug}`;
  heroImage: string;
  eyebrow: string;
  headline: string;
  summary: string;
  contractorAngle: string;
  tags: string[];
  includedInPackages: string[];
  metrics: { value: string; label: string }[];
  deliverables: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  guideSlugs: string[];
}

export const FREE_CONSULTATION_HIGHLIGHT = {
  badge: "100% Free Strategy Consultation",
  headline: "Not sure which plan fits your remodeling business?",
  description:
    "Book a free, no-obligation 30-minute consultation. We review your current website, Google Maps visibility, local competitors, and lead goals — and give you an honest growth roadmap you can keep either way.",
  bullets: [
    "100% Free · Zero sales pressure",
    "Custom audit of your Google & social presence",
    "Clear recommendation: Pilot, Launch, or Custom",
  ],
} as const;

export const GROWTH_PACKAGES: GrowthPackage[] = [
  {
    id: "growth-plan",
    badge: "Already Have a Website",
    audienceTag: "Have a website · Start with the Pilot",
    name: "Growth Plan",
    tagline:
      "Built for home remodeling contractors & service businesses that already have a website and want steady organic leads and a polished brand presence.",
    startingPrice: "$1,000",
    priceSublabel: "Starting Pilot Program",
    commitmentNote:
      "Start with our $1,000 Pilot to see our execution firsthand — then transition into a 1-Year Full Brand Marketing Partnership.",
    featured: false,
    includedServiceSlugs: [
      "seo",
      "website-maintenance",
      "social-media-management",
    ],
    features: [
      "Local & Organic SEO (Google Search, Google Maps & AI Search)",
      "Ongoing Website Maintenance, Speed & Conversion Updates",
      "Social Media Management (Before/After Showcases & Consistency)",
      "Monthly Lead & Visibility Scorecard",
      "Direct Path to 1-Year Full Brand Marketing Ownership",
      "Includes Free 30-Min Strategy Consultation",
    ],
    ctaLabel: "Start $1,000 Pilot",
    contactOptionValue: "Growth Plan — $1,000 Pilot (Have Website)",
  },
  {
    id: "scale-plan",
    badge: "Most Popular · Full Growth + Ads",
    audienceTag: "Have a website · Scale faster with paid leads",
    name: "Scale Plan",
    tagline:
      "Everything in the Growth Plan plus high-intent Google Ads & Social Media Ads to fill your remodeling calendar faster while SEO compounds.",
    startingPrice: "$1,600",
    priceSublabel: "Starting Pilot Program (+ ad spend)",
    commitmentNote:
      "Begin with the Pilot to prove lead flow & ROI — then lock in our 1-Year All-In Brand Marketing Partnership.",
    featured: true,
    includedServiceSlugs: [
      "seo",
      "website-maintenance",
      "social-media-management",
      "paid-ads",
    ],
    features: [
      "Everything in Growth Plan (SEO, Website Maintenance & Social Media)",
      "Google Search & Local Service Ads Management",
      "Facebook & Instagram Lead Generation Campaigns",
      "Dedicated Landing Page & Call-Tracking Optimization",
      "Weekly Ad Performance & Cost-Per-Lead Optimization",
      "1-Year Complete Brand Marketing Partnership Track",
    ],
    ctaLabel: "Start Scale Pilot",
    contactOptionValue: "Scale Plan — $1,600 Pilot (Growth + Paid Ads)",
  },
  {
    id: "launch-plan",
    badge: "Starting Fresh · No Website Yet",
    audienceTag: "No website yet · Launch from zero",
    name: "Launch Plan",
    tagline:
      "Designed for remodeling contractors and growing businesses starting from scratch who need a high-converting website and complete marketing foundation.",
    startingPrice: "$1,250",
    priceSublabel: "Starting Launch Package",
    commitmentNote:
      "We design & launch your website, set up your search & social presence, and scale with you into a 1-Year Brand Partnership.",
    featured: false,
    includedServiceSlugs: [
      "website-maintenance",
      "seo",
      "social-media-management",
    ],
    features: [
      "Custom High-Converting Contractor Website Design & Build",
      "Ongoing Website Maintenance, Hosting Care & Security",
      "Foundational Local SEO & Google Business Profile Setup",
      "Social Media Brand Setup & Initial Content Management",
      "Optional Google & Social Ads Add-On Once Live",
      "Includes Free 30-Min Launch Consultation",
    ],
    ctaLabel: "Launch My Brand",
    contactOptionValue: "Launch Plan — $1,250 (New Website + Growth)",
  },
];

export const CORE_SERVICES: CoreServiceDetail[] = [
  {
    slug: "seo",
    no: "01",
    name: "SEO & Local Search",
    shortTitle: "SEO",
    path: "/services/seo",
    heroImage: "/images/service-seo.webp",
    eyebrow: "Organic Visibility · Google Maps · AI Search",
    headline: "Show up first when homeowners search for a trusted remodeler.",
    summary:
      "We rank home remodeling contractors and local service businesses on Google Search, the Google Maps 3-Pack, and AI tools like ChatGPT and Gemini — turning high-intent searches into booked estimates.",
    contractorAngle:
      "Built for kitchen, bath, ADU, roofing, flooring, and whole-home remodeling contractors (as well as other service brands) who want consistent inbound calls without renting every single click.",
    tags: [
      "Local Google Maps SEO",
      "Service-Area Pages",
      "Technical & On-Page SEO",
      "AI Search Visibility",
    ],
    includedInPackages: ["Growth Plan", "Scale Plan", "Launch Plan"],
    metrics: [
      { value: "Top 3", label: "Google Maps Pack targeting for core remodeling terms" },
      { value: "3.4x", label: "Average lift in qualified inbound estimate calls" },
      { value: "100%", label: "Transparent monthly ranking & lead reporting" },
    ],
    deliverables: [
      {
        title: "Google Business Profile & Map Pack Dominance",
        desc: "Complete optimization of categories, remodeling service lists, geotagged project photos, review velocity strategy, and local citations.",
      },
      {
        title: "High-Intent Service & Location Architecture",
        desc: "Clean, conversion-focused pages for every high-margin service you offer (kitchen remodeling, bathroom renovation, ADUs, additions, or your core specialty).",
      },
      {
        title: "Technical SEO & AI Search (GEO) Readiness",
        desc: "Sub-second speed, schema markup, structured entities, and authoritative content so Google and AI assistants recommend your company first.",
      },
      {
        title: "Monthly Call & Pipeline Attribution",
        desc: "Clear monthly scorecards showing rankings, map calls, form submissions, and exact next-month priorities — zero vanity jargon.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Free Market & Competitor Audit",
        desc: "We benchmark your current Google Search & Maps visibility against top local contractors.",
      },
      {
        step: "02",
        title: "Technical & GBP Foundation",
        desc: "We fix crawl/speed bottlenecks, clean up schema, and overhaul your Google Business Profile.",
      },
      {
        step: "03",
        title: "Authority & Service-Page Expansion",
        desc: "We publish high-intent remodeling service pages, project proofs, and local trust signals.",
      },
      {
        step: "04",
        title: "Compounding Monthly Growth",
        desc: "Ongoing optimization during your Pilot and 1-Year Brand Partnership to lock in page-one demand.",
      },
    ],
    faqs: [
      {
        q: "How does SEO work inside the $1,000 Pilot Program?",
        a: "During the Pilot, we immediately execute the highest-leverage technical fixes, Google Business Profile optimization, and core service-page improvements so you see measurable movement and experience how we work before entering our 1-Year Brand Partnership.",
      },
      {
        q: "Do you only do SEO for home remodeling contractors?",
        a: "Home remodeling contractors are our primary specialty — we know homeowner search behavior inside out — and we also apply the exact same revenue-focused SEO playbook for other local service and growth businesses.",
      },
      {
        q: "Can I hire Katella Digital for SEO only?",
        a: "Yes! While most clients choose our Growth Plan or Scale Plan for full-brand coverage, our Custom Plan lets you pick SEO as a standalone engagement.",
      },
    ],
    guideSlugs: [
      "california-local-seo-google-maps-playbook",
      "seo-vs-google-ads-where-to-spend-first",
      "structured-data-for-ai-and-modern-seo",
    ],
  },
  {
    slug: "website-maintenance",
    no: "02",
    name: "Website Design & Maintenance",
    shortTitle: "Website & Maintenance",
    path: "/services/website-maintenance",
    heroImage: "/images/service-web-app-dev.webp",
    eyebrow: "New Contractor Builds · Ongoing Care · Conversion UX",
    headline: "A fast, trustworthy website that turns visitors into booked jobs.",
    summary:
      "Whether you need a brand-new remodeling website built from scratch or reliable ongoing maintenance for your existing site, we keep your digital storefront lightning-fast, secure, and engineered to convert.",
    contractorAngle:
      "Homeowners judge craftsmanship in 3 seconds. We showcase your completed remodeling projects, licenses, and reviews cleanly — and keep every form, gallery, and mobile layout spotless month after month.",
    tags: [
      "New Website Builds",
      "Monthly Maintenance",
      "Speed & Security Care",
      "Lead-Form Optimization",
    ],
    includedInPackages: ["Growth Plan", "Scale Plan", "Launch Plan"],
    metrics: [
      { value: "< 1.2s", label: "Mobile load speed engineered for homeowner traffic" },
      { value: "99.9%", label: "Monitored uptime, security & backup reliability" },
      { value: "24h", label: "Fast turnaround on project photo & copy updates" },
    ],
    deliverables: [
      {
        title: "New High-Converting Website (Launch Plan)",
        desc: "Custom-designed, mobile-first website with project galleries, service breakdowns, instant quote forms, and clean SEO structure.",
      },
      {
        title: "Ongoing Maintenance & Updates (All Plans)",
        desc: "Regular content updates, fresh before-and-after project uploads, security patching, backups, and broken-link monitoring.",
      },
      {
        title: "Conversion Rate & Mobile Optimization",
        desc: "Click-to-call buttons, frictionless estimate request forms, trust badges, and fast mobile pages built for homeowners browsing on phones.",
      },
      {
        title: "Analytics & Lead Tracking Setup",
        desc: "Clean Google Analytics 4, call tracking, and form attribution so you know exactly which channels generate booked projects.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Audit or Launch Blueprint",
        desc: "We inspect your existing site for speed/conversion leaks — or wireframe your new site if you're starting fresh.",
      },
      {
        step: "02",
        title: "Design, Speed & Trust Upgrade",
        desc: "We build or polish your pages around clear service offers, real project proof, and effortless quote booking.",
      },
      {
        step: "03",
        title: "Proactive Monthly Care",
        desc: "Security updates, speed checks, new project additions, and seasonal offer updates handled for you.",
      },
      {
        step: "04",
        title: "Continuous Conversion Lift",
        desc: "We refine CTAs, landing pages, and forms based on real visitor behavior every month.",
      },
    ],
    faqs: [
      {
        q: "What if I already have a website?",
        a: "Choose our Growth Plan ($1,000 Pilot) or Scale Plan ($1,600 Pilot). We maintain, speed up, update, and optimize your existing site without forcing an unnecessary rebuild.",
      },
      {
        q: "What if I don't have a website yet?",
        a: "Our Launch Plan ($1,250) is built specifically for you — we design and launch a complete contractor website from scratch, set up your SEO & social presence, and maintain it going forward.",
      },
      {
        q: "Can you upload our new remodeling project photos every month?",
        a: "Absolutely. Send us job-site before/after photos via WhatsApp or email and we format, compress, and publish them cleanly to your site and social profiles.",
      },
    ],
    guideSlugs: [
      "high-converting-landing-page-anatomy",
      "conversion-tracking-google-analytics-4-guide",
      "structured-data-for-ai-and-modern-seo",
    ],
  },
  {
    slug: "social-media-management",
    no: "03",
    name: "Social Media Management",
    shortTitle: "Social Media",
    path: "/services/social-media-management",
    heroImage: "/images/service-social-media.webp",
    eyebrow: "Brand Authority · Project Showcases · Consistency",
    headline: "Turn your completed builds into a brand homeowners trust.",
    summary:
      "Consistent, high-craft social media management across Instagram, Facebook, and local channels — showcasing your transformations, educating homeowners, and keeping your company top-of-mind.",
    contractorAngle:
      "Before signing a $30k–$150k remodeling contract, homeowners check your Instagram and Facebook. We make sure your feed looks active, credible, and unmistakably premium while you stay focused on job sites.",
    tags: [
      "Before & After Reels",
      "Content Calendar",
      "Facebook & Instagram",
      "Brand Consistency",
    ],
    includedInPackages: ["Growth Plan", "Scale Plan", "Launch Plan"],
    metrics: [
      { value: "100%", label: "Done-for-you design, captions & consistent scheduling" },
      { value: "2.8x", label: "Higher trust & profile-to-inquiry conversion rate" },
      { value: "Zero", label: "Hours wasted trying to post after long job-site days" },
    ],
    deliverables: [
      {
        title: "Before-and-After Project Showcases",
        desc: "Branded carousels, short-form walkthrough reels, and project spotlights that highlight your craftsmanship and finish quality.",
      },
      {
        title: "Monthly Editorial Calendar & Copywriting",
        desc: "Done-for-you captions, local hashtags, homeowner FAQ posts, and review graphics aligned with your brand voice.",
      },
      {
        title: "Profile Optimization & Visual Cohesion",
        desc: "Clean bios, highlight covers, direct quote links, and cohesive dark-luxury or brand-matched visual templates.",
      },
      {
        title: "Engagement & Growth Insights",
        desc: "Monthly reach, engagement, and DM/inquiry tracking integrated directly into your full-brand marketing report.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Visual & Voice Alignment",
        desc: "We set up branded templates and collect raw job-site photos/clips from your team.",
      },
      {
        step: "02",
        title: "Monthly Content Production",
        desc: "Our designers craft your monthly calendar of transformations, tips, and client reviews.",
      },
      {
        step: "03",
        title: "Consistent Publishing",
        desc: "Every post goes live on schedule across Instagram and Facebook — zero effort needed from you.",
      },
      {
        step: "04",
        title: "Optimize for Inquiries",
        desc: "We double down on the project formats and hooks that generate real homeowner DMs and calls.",
      },
    ],
    faqs: [
      {
        q: "Do I have to film complicated videos on job sites?",
        a: "Not at all! Simple smartphone before/after photos and quick 10-second walkthrough clips are more than enough — our creative team edits, brands, and turns them into polished posts.",
      },
      {
        q: "Is Social Media Management included in the $1,000 Pilot?",
        a: "Yes! Both the Growth Plan ($1,000 Pilot) and Scale Plan ($1,600 Pilot) include full Social Media Management alongside SEO and Website Maintenance.",
      },
      {
        q: "Does this also work for non-remodeling industries?",
        a: "Yes — we tailor the exact visual storytelling and posting cadence to any local service, hospitality, healthcare, or commercial brand.",
      },
    ],
    guideSlugs: [
      "performance-creative-that-actually-converts",
      "california-digital-marketing-trends-2026",
      "brand-positioning-before-scaling-paid-ads",
    ],
  },
  {
    slug: "paid-ads",
    no: "04",
    name: "Google & Social Media Ads",
    shortTitle: "Google & Social Ads",
    path: "/services/paid-ads",
    heroImage: "/images/service-google-ads.webp",
    eyebrow: "Google Search Ads · Meta Lead Ads · Fast Pipeline",
    headline: "Fill your estimate calendar fast with targeted paid campaigns.",
    summary:
      "High-intent Google Search Ads paired with thumb-stopping Facebook & Instagram lead campaigns — built to put qualified remodeling and service inquiries on your calendar right away.",
    contractorAngle:
      "SEO builds long-term equity, while Google & Social Ads bring leads this week. Included inside our Scale Plan (or available standalone via Custom Plan) with strict wasted-spend protection.",
    tags: [
      "Google Search Ads",
      "Facebook & IG Lead Ads",
      "Retargeting Funnels",
      "Call & Lead Tracking",
    ],
    includedInPackages: ["Scale Plan", "Custom Plan"],
    metrics: [
      { value: "3.8x", label: "More booked jobs with conversion-focused ad funnels" },
      { value: "Weekly", label: "Search-term cleanup & creative testing sprints" },
      { value: "100%", label: "You own your ad accounts, data & ad spend directly" },
    ],
    deliverables: [
      {
        title: "Google Search & High-Intent Local Campaigns",
        desc: "Exact-match buyer keywords (kitchen remodel, bath renovation, ADU builder, etc.) with aggressive negative keyword filtering so you never pay for DIYers or job seekers.",
      },
      {
        title: "Facebook & Instagram Project Lead Ads",
        desc: "Visual before-and-after ads and homeowner offer campaigns targeting high-equity zip codes with qualifying lead forms.",
      },
      {
        title: "Conversion Landing Pages & Call Tracking",
        desc: "Dedicated offer pages and tracked phone numbers so every dollar of ad spend ties directly to real homeowner calls and estimates.",
      },
      {
        title: "Retargeting That Closes Fence-Sitters",
        desc: "Smart follow-up ads showing your best reviews and finished projects to homeowners who visited your website but haven't booked yet.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Demand & Budget Forecast",
        desc: "During your free consultation, we estimate real local click costs and target cost-per-lead.",
      },
      {
        step: "02",
        title: "Campaign, Creative & Tracking Build",
        desc: "We build tightly targeted Google and Meta campaigns with verified call and form tracking.",
      },
      {
        step: "03",
        title: "Launch & Rapid Optimization",
        desc: "Weekly bid tuning, negative keyword pruning, and fresh ad creative tests to drive down lead cost.",
      },
      {
        step: "04",
        title: "Scale Winning Channels",
        desc: "Shift budget toward the services and zip codes delivering the highest-margin booked projects.",
      },
    ],
    faqs: [
      {
        q: "Which package includes Google & Social Media Ads?",
        a: "Our Scale Plan ($1,600 Pilot) includes full Google Ads and Social Media Ads management on top of SEO, Website Maintenance, and Social Media Management. You can also choose Paid Ads standalone through our Custom Plan.",
      },
      {
        q: "Is ad spend included in the management fee?",
        a: "Ad spend is paid directly by you to Google and Meta from your own ad account so you always maintain 100% ownership and transparency over every dollar.",
      },
      {
        q: "How quickly can leads start coming in?",
        a: "Most Google Search and Facebook/Instagram campaigns go live within 5–7 business days and begin generating tracked homeowner inquiries within the first two weeks.",
      },
    ],
    guideSlugs: [
      "california-google-ads-cpc-benchmarks-budget-guide",
      "seo-vs-google-ads-where-to-spend-first",
      "conversion-tracking-google-analytics-4-guide",
    ],
  },
];

export function getCoreServiceBySlug(
  slug: string
): CoreServiceDetail | undefined {
  return CORE_SERVICES.find((s) => s.slug === slug);
}
