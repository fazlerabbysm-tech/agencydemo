export interface PackageFeatureRow {
  icon: "globe" | "search" | "wrench" | "share" | "megaphone" | "shield" | "calendar";
  title: string;
  meta: string;
}

export interface GrowthPackage {
  id: "launch-plan" | "growth-plan" | "scale-plan";
  planNo: string;
  badge: string;
  audienceTag: string;
  name: string;
  tagline: string;
  startingPrice: string;
  priceUnit: string;
  shortPrice: string;
  priceSublabel: string;
  commitmentNote: string;
  featured?: boolean;
  pillTags: string[];
  includedServiceSlugs: CoreServiceSlug[];
  visualItems: PackageFeatureRow[];
  ctaLabel: string;
  contactOptionValue: string;
}

export interface PackageComparisonRow {
  capability: string;
  launch: string | boolean;
  growth: string | boolean;
  scale: string | boolean;
}

export type CoreServiceSlug =
  | "seo"
  | "website-development"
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
  shortDesc: string;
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
  badge: "100% Free Consultation",
  headline: "Not sure which plan fits?",
  description:
    "Book a free 30-minute strategy call. We audit your local market and map your growth plan — zero pressure.",
  bullets: [
    "100% Free · Zero obligation",
    "Google & website visibility audit",
    "Launch, Pilot, Scale, or Custom",
  ],
} as const;

export const GROWTH_PACKAGES: GrowthPackage[] = [
  {
    id: "launch-plan",
    planNo: "01",
    badge: "No Website Yet",
    audienceTag: "For New Contractors",
    name: "Launch Plan",
    tagline:
      "No website yet? Launch fast with a conversion-ready website, SEO foundation & social presence.",
    startingPrice: "$1,250",
    priceUnit: "/ month",
    shortPrice: "$1,250 / mo",
    priceSublabel: "Monthly · Custom Website Build + Growth Foundation",
    commitmentNote: "Launch smoothly, then scale into a 1-Year Brand Partnership.",
    featured: false,
    pillTags: ["Website Build", "Local SEO", "Social Setup"],
    includedServiceSlugs: [
      "website-development",
      "seo",
      "social-media-management",
    ],
    visualItems: [
      {
        icon: "globe",
        title: "Custom Contractor Website",
        meta: "Fast, mobile-first site engineered for remodeling leads",
      },
      {
        icon: "wrench",
        title: "Ongoing Website Maintenance",
        meta: "Speed optimization, security, backups & monthly updates",
      },
      {
        icon: "search",
        title: "Local SEO & Google Maps Setup",
        meta: "Google Business Profile optimization & local rankings",
      },
      {
        icon: "share",
        title: "Social Media Setup & Management",
        meta: "Branded profiles, project showcases & consistent posting",
      },
    ],
    ctaLabel: "Choose Launch Plan",
    contactOptionValue: "Launch Plan — $1,250/mo (No Website Yet)",
  },
  {
    id: "growth-plan",
    planNo: "02",
    badge: "Pilot Program · Popular",
    audienceTag: "Already Have a Website",
    name: "Growth Plan",
    tagline:
      "Start with our $1,000/mo Pilot to experience our quality — then transition into a 1-Year Full Brand Partnership.",
    startingPrice: "$1,000",
    priceUnit: "/ month",
    shortPrice: "$1,000 / mo",
    priceSublabel: "Monthly Pilot → 1-Year Full Brand Marketing Partnership",
    commitmentNote: "Test our execution risk-free before committing for the year.",
    featured: true,
    pillTags: ["Local SEO", "Web Maintenance", "Social Media"],
    includedServiceSlugs: [
      "seo",
      "website-development",
      "social-media-management",
    ],
    visualItems: [
      {
        icon: "search",
        title: "Full Local & Organic SEO",
        meta: "Google Search, Map Pack & AI Search (ChatGPT/Gemini)",
      },
      {
        icon: "wrench",
        title: "Website Maintenance & CRO",
        meta: "Monthly updates, speed care & lead-form optimization",
      },
      {
        icon: "share",
        title: "Social Media Management",
        meta: "Before/after reels, project showcases & brand consistency",
      },
      {
        icon: "shield",
        title: "1-Year Brand Partnership Track",
        meta: "Full brand marketing ownership once you love the Pilot",
      },
    ],
    ctaLabel: "Choose Growth Plan",
    contactOptionValue: "Growth Plan — $1,000/mo Pilot (Have Website)",
  },
  {
    id: "scale-plan",
    planNo: "03",
    badge: "Full Growth + Ads",
    audienceTag: "Scale Leads Faster",
    name: "Scale Plan",
    tagline:
      "Everything in Growth plus high-intent Google Ads & Social Media Ads to fill your remodeling calendar faster.",
    startingPrice: "$2,500",
    priceUnit: "/ month",
    shortPrice: "$2,500 / mo",
    priceSublabel: "Monthly Full-Scale Management (+ ad spend)",
    commitmentNote: "Complete organic + paid engine under one roof all year.",
    featured: false,
    pillTags: ["All Growth Plan", "Google Ads", "Meta Lead Ads"],
    includedServiceSlugs: [
      "seo",
      "website-development",
      "social-media-management",
      "paid-ads",
    ],
    visualItems: [
      {
        icon: "shield",
        title: "Everything in Growth Plan",
        meta: "SEO, Website Maintenance & Social Media Management",
      },
      {
        icon: "megaphone",
        title: "Google Search & Local Ads",
        meta: "Capture homeowners actively searching for remodelers",
      },
      {
        icon: "share",
        title: "Facebook & Instagram Lead Ads",
        meta: "Before/after project ads & local retargeting funnels",
      },
      {
        icon: "calendar",
        title: "Weekly Optimization & Tracking",
        meta: "Call tracking, cost-per-lead tuning & strategy reports",
      },
    ],
    ctaLabel: "Choose Scale Plan",
    contactOptionValue: "Scale Plan — $2,500/mo (Growth + Paid Ads)",
  },
];

export const PACKAGE_COMPARISON_ROWS: PackageComparisonRow[] = [
  {
    capability: "Custom Website Build / Optimization",
    launch: "New Build",
    growth: "CRO & Care",
    scale: "Revamp + CRO",
  },
  {
    capability: "Ongoing Website Maintenance",
    launch: true,
    growth: true,
    scale: true,
  },
  {
    capability: "SEO & Google Maps Visibility",
    launch: "Foundational",
    growth: "Full Growth SEO",
    scale: "Advanced SEO + AI",
  },
  {
    capability: "Social Media Management",
    launch: "Setup + Posts",
    growth: true,
    scale: true,
  },
  {
    capability: "Google Search & Local Ads",
    launch: false,
    growth: false,
    scale: true,
  },
  {
    capability: "Facebook & Instagram Lead Ads",
    launch: false,
    growth: false,
    scale: true,
  },
  {
    capability: "100% Free Strategy Consultation",
    launch: true,
    growth: true,
    scale: true,
  },
  {
    capability: "1-Year Full Brand Partnership Track",
    launch: true,
    growth: true,
    scale: true,
  },
];

export const CORE_SERVICES: CoreServiceDetail[] = [
  {
    slug: "seo",
    no: "01",
    name: "SEO & Local Search",
    shortTitle: "SEO",
    path: "/services/seo",
    heroImage: "/images/services/svc-seo.png?v=2",
    eyebrow: "Organic Visibility · Google Maps · AI Search",
    headline: "Show up first when homeowners search for a trusted remodeler.",
    summary:
      "We rank home remodeling contractors and local service businesses on Google Search, the Google Maps 3-Pack, and AI tools like ChatGPT and Gemini — turning high-intent searches into booked estimates.",
    shortDesc: "Rank #1 on Google Search, Maps & AI tools.",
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
      {
        q: "How long does it take to see Google Maps & Search results?",
        a: "Most contractors see measurable Google Business Profile call and map-pack movement within 30 to 60 days, with stronger organic rankings compounding over 3 to 6 months.",
      },
      {
        q: "What kind of SEO reporting will I receive?",
        a: "You get clear monthly and 3-month performance reports tracking keyword rankings, Google Maps calls, organic form leads, and exact next steps — zero vanity metrics.",
      },
    ],
    guideSlugs: [
      "california-local-seo-google-maps-playbook",
      "seo-vs-google-ads-where-to-spend-first",
      "structured-data-for-ai-and-modern-seo",
    ],
  },
  {
    slug: "website-development",
    no: "02",
    name: "Website Development",
    shortTitle: "Website Development",
    path: "/services/website-development",
    heroImage: "/images/services/svc-web-design.png?v=3",
    eyebrow: "New Contractor Builds · Ongoing Care · Conversion UX",
    headline: "A fast, trustworthy website that turns visitors into booked jobs.",
    summary:
      "Whether you need a brand-new remodeling website built from scratch or reliable ongoing maintenance for your existing site, we keep your digital storefront lightning-fast, secure, and engineered to convert.",
    shortDesc: "New contractor builds + monthly speed & care.",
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
        a: "Choose our Growth Plan ($1,000 Pilot) or Scale Plan ($2,500). We maintain, speed up, update, and optimize your existing site without forcing an unnecessary rebuild.",
      },
      {
        q: "What if I don't have a website yet?",
        a: "Our Launch Plan ($1,250) is built specifically for you — we design and launch a complete contractor website from scratch, set up your SEO & social presence, and maintain it going forward.",
      },
      {
        q: "Can you upload our new remodeling project photos every month?",
        a: "Absolutely. Send us job-site before/after photos via WhatsApp or email and we format, compress, and publish them cleanly to your site and social profiles.",
      },
      {
        q: "Will I own my domain and website?",
        a: "Yes, 100%. Your domain, hosting access, and website assets stay under your business ownership at all times.",
      },
      {
        q: "How fast can a new contractor website go live?",
        a: "A custom, mobile-first contractor website typically goes from kickoff to live launch in 2 to 3 weeks, complete with quote forms and local SEO setup.",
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
    heroImage: "/images/services/svc-social-media.png?v=2",
    eyebrow: "Brand Authority · Project Showcases · Consistency",
    headline: "Turn your completed builds into a brand homeowners trust.",
    summary:
      "Consistent, high-craft social media management across Instagram, Facebook, and local channels — showcasing your transformations, educating homeowners, and keeping your company top-of-mind.",
    shortDesc: "Before/after reels & consistent brand authority.",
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
        a: "Yes! Both the Growth Plan ($1,000 Pilot) and Scale Plan ($2,500) include full Social Media Management alongside SEO and Website Maintenance.",
      },
      {
        q: "Does this also work for non-remodeling industries?",
        a: "Yes — we tailor the exact visual storytelling and posting cadence to any local service, hospitality, healthcare, or commercial brand.",
      },
      {
        q: "Which platforms do you manage?",
        a: "We focus on the channels where homeowners actually check contractors — Instagram, Facebook, and Google Business Profile photo/post updates.",
      },
      {
        q: "Do I approve posts before they go live?",
        a: "Yes. You can review your monthly content batch ahead of time or let our team publish automatically once your brand templates are approved.",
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
    heroImage: "/images/services/svc-google-ads.png?v=2",
    eyebrow: "Google Search Ads · Meta Lead Ads · Fast Pipeline",
    headline: "Fill your estimate calendar fast with targeted paid campaigns.",
    summary:
      "High-intent Google Search Ads paired with thumb-stopping Facebook & Instagram lead campaigns — built to put qualified remodeling and service inquiries on your calendar right away.",
    shortDesc: "Google Search & Meta lead ads that book jobs.",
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
        a: "Our Scale Plan ($2,500) includes full Google Ads and Social Media Ads management on top of SEO, Website Maintenance, and Social Media Management. You can also choose Paid Ads standalone through our Custom Plan.",
      },
      {
        q: "Is ad spend included in the management fee?",
        a: "Ad spend is paid directly by you to Google and Meta from your own ad account so you always maintain 100% ownership and transparency over every dollar.",
      },
      {
        q: "How quickly can leads start coming in?",
        a: "Most Google Search and Facebook/Instagram campaigns go live within 5–7 business days and begin generating tracked homeowner inquiries within the first two weeks.",
      },
      {
        q: "How do you prevent wasted ad spend on bad clicks?",
        a: "We use exact-match buyer keywords, strict negative keyword lists, zip-code targeting, and qualifying lead forms so you don't pay for DIYers or out-of-area clicks.",
      },
      {
        q: "Do you track phone calls and form leads from ads?",
        a: "Yes. Every campaign includes call tracking and conversion attribution so you see exact cost-per-lead and booked estimate performance every month.",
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
