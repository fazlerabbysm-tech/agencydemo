import type { ReactNode } from "react";
import { CheckCircle2, Cpu, Gauge, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";

interface StackItem {
  name: string;
  role: string;
  icon: ReactNode;
}

interface DepthPillar {
  badge: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: typeof Cpu;
}

interface ServiceExpertiseData {
  stackEyebrow: string;
  stackTitle: string;
  stackSubtitle: string;
  stack: StackItem[];
  depthEyebrow: string;
  depthTitle: string;
  pillars: DepthPillar[];
}

/* Crisp SVG Brand & Platform Icons */
function NextJsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 16V8.5L16.5 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 8.5V13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function WordPressIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.2 9.2L8.7 18.4L11.4 11.1M11.4 11.1L14.3 18.4L17.6 9.5M9.5 9.2H12.2M15.2 9.2H17.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ShopifyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M6.5 7.5L5 20H19L17.5 7.5H6.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9 7.5V6C9 4.3 10.3 3 12 3C13.7 3 15 4.3 15 6V7.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M10 12.2C10.5 11.4 13.5 11.4 13.5 12.8C13.5 14 10 14 10 15.4C10 16.6 13.2 16.8 14 15.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloudflareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M6.8 17.5H18.2C19.8 17.5 21 16.3 21 14.8C21 13.4 19.9 12.2 18.5 12.1C18 9.2 15.5 7 12.4 7C9.6 7 7.2 8.9 6.5 11.5C4.5 11.7 3 13.3 3 15.2C3 16.5 4.1 17.5 6.8 17.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M20.5 12.2C20.5 11.5 20.4 10.9 20.3 10.3H12V13.9H16.8C16.6 15 15.9 16 14.9 16.6V19H17.8C19.5 17.4 20.5 15 20.5 12.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.8C14.4 20.8 16.4 20 17.8 19L14.9 16.6C14.1 17.1 13.1 17.5 12 17.5C9.7 17.5 7.8 16 7.1 13.9H4.1V16.3C5.6 19 8.6 20.8 12 20.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M7.1 13.9C6.9 13.3 6.8 12.7 6.8 12C6.8 11.3 6.9 10.7 7.1 10.1V7.7H4.1C3.4 9 3.1 10.5 3.1 12C3.1 13.5 3.4 15 4.1 16.3L7.1 13.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.5C13.3 6.5 14.5 7 15.4 7.8L17.9 5.3C16.4 3.9 14.4 3.2 12 3.2C8.6 3.2 5.6 5 4.1 7.7L7.1 10.1C7.8 8 9.7 6.5 12 6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M12 21C12 21 18.5 14.8 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 14.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function AiSparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M12 3L13.9 8.6L19.5 10.5L13.9 12.4L12 18L10.1 12.4L4.5 10.5L10.1 8.6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M18.5 16L19.3 18.2L21.5 19L19.3 19.8L18.5 22L17.7 19.8L15.5 19L17.7 18.2L18.5 16Z" fill="currentColor" />
    </svg>
  );
}

function AnalyticsBarsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="4" y="13" width="3.5" height="7" rx="1" stroke="currentColor" strokeWidth="1.7" />
      <rect x="10.2" y="9" width="3.5" height="11" rx="1" stroke="currentColor" strokeWidth="1.7" />
      <rect x="16.5" y="4" width="3.5" height="16" rx="1" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M14.5 20V12.8H17L17.4 9.8H14.5V8C14.5 7.1 14.8 6.5 16 6.5H17.5V3.9C17.2 3.8 16.2 3.8 15.2 3.8C12.8 3.8 11.3 5.2 11.3 7.7V9.8H8.8V12.8H11.3V20H14.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10.2 9.2L15.4 12L10.2 14.8V9.2Z" fill="currentColor" />
    </svg>
  );
}

function MetaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M3.5 14.2C3.5 10.6 5.6 7.5 8 7.5C10 7.5 11.2 9.4 12 11.2C12.8 9.4 14 7.5 16 7.5C18.4 7.5 20.5 10.6 20.5 14.2C20.5 16.2 19.2 17.5 17.5 17.5C15.5 17.5 13.8 14.8 12 12.2C10.2 14.8 8.5 17.5 6.5 17.5C4.8 17.5 3.5 16.2 3.5 14.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SERVICE_EXPERTISE: Record<string, ServiceExpertiseData> = {
  "website-maintenance": {
    stackEyebrow: "Platforms & Engineering Stack",
    stackTitle: "Technologies We Build & Maintain",
    stackSubtitle:
      "From custom Next.js web apps to WordPress contractor sites — we engineer fast, secure digital storefronts built to convert.",
    stack: [
      {
        name: "Next.js",
        role: "Sub-second custom sites & SEO architecture",
        icon: <NextJsIcon />,
      },
      {
        name: "WordPress",
        role: "Custom themes, speed tuning & plugin care",
        icon: <WordPressIcon />,
      },
      {
        name: "React & TypeScript",
        role: "Interactive quote tools & clean UI",
        icon: <ReactIcon />,
      },
      {
        name: "Shopify & Woo",
        role: "High-converting service & product checkouts",
        icon: <ShopifyIcon />,
      },
      {
        name: "Cloudflare & Edge",
        role: "SSL, CDN speed, firewall & uptime protection",
        icon: <CloudflareIcon />,
      },
    ],
    depthEyebrow: "Deep Web Expertise",
    depthTitle: "How We Turn Contractor Websites Into Lead Engines",
    pillars: [
      {
        badge: "01 · Build",
        title: "Custom Speed & Mobile UX",
        desc: "Homeowners leave slow sites in 3 seconds. We build mobile-first pages that load under 1.2 seconds.",
        bullets: [
          "Next.js / WordPress clean architecture",
          "Before & after project galleries",
          "Thumb-friendly click-to-call & quote CTAs",
        ],
        icon: Gauge,
      },
      {
        badge: "02 · Care",
        title: "24/7 Maintenance & Security",
        desc: "Never worry about broken forms, hacked plugins, or downtime costing you high-ticket jobs.",
        bullets: [
          "Automated daily backups & core updates",
          "Uptime, SSL & Cloudflare firewall monitoring",
          "Same-day text, photo & offer updates",
        ],
        icon: ShieldCheck,
      },
      {
        badge: "03 · Convert",
        title: "Lead Capture & CRM Sync",
        desc: "Every form, Calendly booking, and phone tap is tracked and routed straight to your inbox.",
        bullets: [
          "Spam-proof Turnstile lead forms",
          "Calendly & WhatsApp instant booking",
          "GA4, GTM & Clarity conversion tracking",
        ],
        icon: Cpu,
      },
    ],
  },
  seo: {
    stackEyebrow: "Search & AI Visibility Stack",
    stackTitle: "Platforms We Rank You On",
    stackSubtitle:
      "We combine local Google Maps dominance, technical SEO, and AI Search (GEO) so homeowners find you first everywhere they search.",
    stack: [
      {
        name: "Google Search",
        role: "High-intent organic rankings for trade keywords",
        icon: <GoogleIcon />,
      },
      {
        name: "Google Maps / GBP",
        role: "Top-3 local Map Pack & call generation",
        icon: <MapPinIcon />,
      },
      {
        name: "AI Search (GEO)",
        role: "Visibility in ChatGPT, Gemini & Perplexity",
        icon: <AiSparkIcon />,
      },
      {
        name: "Search Console",
        role: "Crawl health, indexing & keyword telemetry",
        icon: <AnalyticsBarsIcon />,
      },
      {
        name: "Cloudflare & Speed",
        role: "Core Web Vitals & schema performance",
        icon: <CloudflareIcon />,
      },
    ],
    depthEyebrow: "Deep SEO Expertise",
    depthTitle: "Built Specifically for Local Homeowner Search",
    pillars: [
      {
        badge: "01 · Local",
        title: "Google Maps 3-Pack Dominance",
        desc: "Most contractor calls come from Google Maps. We optimize every signal Google uses to rank local crews.",
        bullets: [
          "Primary & secondary GBP category tuning",
          "Geotagged project photos & weekly posts",
          "Consistent NAP citations & review velocity",
        ],
        icon: Target,
      },
      {
        badge: "02 · Structure",
        title: "Service & City Page Silos",
        desc: "One generic page won't rank. We build dedicated pages for every core trade and target city.",
        bullets: [
          "Kitchen, bath, roof, HVAC & ADU silos",
          "Clean URL structure & internal linking",
          "LocalBusiness & FAQ JSON-LD schema",
        ],
        icon: Cpu,
      },
      {
        badge: "03 · Proof",
        title: "AI Search (GEO) & Tracking",
        desc: "Future-proof visibility across AI assistants plus transparent monthly call & lead reporting.",
        bullets: [
          "Entity authority for ChatGPT & Gemini",
          "Monthly ranking & map-call scorecards",
          "Zero vanity metrics — only booked leads",
        ],
        icon: TrendingUp,
      },
    ],
  },
  "social-media-management": {
    stackEyebrow: "Content & Social Channels",
    stackTitle: "Where We Build Homeowner Trust",
    stackSubtitle:
      "Homeowners check your social profiles before signing a $10k–$100k contract. We turn your job-site work into daily authority.",
    stack: [
      {
        name: "Instagram & Reels",
        role: "Before/after project reveals & local reach",
        icon: <InstagramIcon />,
      },
      {
        name: "Facebook",
        role: "Neighborhood proof, shares & homeowner trust",
        icon: <FacebookIcon />,
      },
      {
        name: "YouTube Shorts",
        role: "Searchable walkthroughs & craftsmanship clips",
        icon: <YouTubeIcon />,
      },
      {
        name: "Meta Business",
        role: "Scheduled calendar & audience insights",
        icon: <MetaIcon />,
      },
      {
        name: "Google GBP Posts",
        role: "Synced project updates on Google Maps",
        icon: <MapPinIcon />,
      },
    ],
    depthEyebrow: "Deep Social Expertise",
    depthTitle: "Turn Raw Job-Site Clips Into Booked Estimates",
    pillars: [
      {
        badge: "01 · Visuals",
        title: "Before & After Storytelling",
        desc: "Send us raw phone photos or 15-second clips — our team edits them into crisp, branded posts.",
        bullets: [
          "Short-form Reels & before/after carousels",
          "Consistent crimson/brand visual templates",
          "Crew & craftsmanship trust spotlights",
        ],
        icon: Sparkles,
      },
      {
        badge: "02 · Authority",
        title: "Reviews & Social Proof",
        desc: "Showcase 5-star homeowner testimonials, warranties, and licenses so prospects trust you fast.",
        bullets: [
          "5-star review graphic templates",
          "Neighborhood project case highlights",
          "Clear call-to-action in every caption",
        ],
        icon: ShieldCheck,
      },
      {
        badge: "03 · Consistency",
        title: "Done-for-You Calendar",
        desc: "Never let your page sit silent for months. We handle planning, copy, hashtags, and publishing.",
        bullets: [
          "Steady weekly multi-platform posting",
          "Local geo-tags for California & target cities",
          "Monthly engagement & reach summary",
        ],
        icon: TrendingUp,
      },
    ],
  },
  "paid-ads": {
    stackEyebrow: "Paid Acquisition Stack",
    stackTitle: "Ad Platforms & Attribution Tools",
    stackSubtitle:
      "We pair high-intent Google Search with visual Meta retargeting and full call tracking so every ad dollar produces measurable estimates.",
    stack: [
      {
        name: "Google Search Ads",
        role: "Capture urgent 'near me' homeowner searches",
        icon: <GoogleIcon />,
      },
      {
        name: "Meta Ads (FB & IG)",
        role: "Before/after offers & local retargeting",
        icon: <MetaIcon />,
      },
      {
        name: "YouTube & Display",
        role: "Local brand recall across target ZIP codes",
        icon: <YouTubeIcon />,
      },
      {
        name: "GA4 & Call Tracking",
        role: "Exact cost-per-lead & booked-job ROI",
        icon: <AnalyticsBarsIcon />,
      },
      {
        name: "Google Maps Promoted",
        role: "Top-of-map visibility for service areas",
        icon: <MapPinIcon />,
      },
    ],
    depthEyebrow: "Deep Paid Ads Expertise",
    depthTitle: "Engineered for Qualified Homeowner Calls — Zero Waste",
    pillars: [
      {
        badge: "01 · Intent",
        title: "Tight Keyword & ZIP Control",
        desc: "We block irrelevant DIY searches and focus budget strictly on profitable jobs in your service radius.",
        bullets: [
          "Aggressive negative keyword lists",
          "ZIP-code & high-income radius targeting",
          "Call-only & high-intent search ad groups",
        ],
        icon: Target,
      },
      {
        badge: "02 · Creative",
        title: "Scroll-Stopping Meta Funnels",
        desc: "Turn past project photos and clear estimate offers into predictable homeowner leads on FB & IG.",
        bullets: [
          "Before/after carousel & video ad hooks",
          "Website retargeting for undecided visitors",
          "Dedicated high-converting landing pages",
        ],
        icon: Gauge,
      },
      {
        badge: "03 · ROI",
        title: "Full Call & Lead Attribution",
        desc: "Know exactly how many phone calls and estimate requests your budget generated every single week.",
        bullets: [
          "GA4, GTM & phone call conversion tracking",
          "Weekly bid & CPA optimization",
          "Clear cost-per-qualified-lead reporting",
        ],
        icon: TrendingUp,
      },
    ],
  },
};

export default function ServiceExpertiseShowcase({ slug }: { slug: string }) {
  const data = SERVICE_EXPERTISE[slug];
  if (!data) return null;

  return (
    <section className="py-10 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-12">
        {/* Part 1: Platforms & Tech Stack with Icons */}
        <div className="kd-brand-glass rounded-3xl p-6 sm:p-9 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#FF4D73] mb-2">
                <span className="h-[2px] w-5 bg-[#EB0F38] inline-block" />
                {data.stackEyebrow}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                {data.stackTitle}
              </h2>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              {data.stackSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {data.stack.map((item) => (
              <div
                key={item.name}
                className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
              >
                <span className="kd-icon-box h-11 w-11 rounded-xl flex items-center justify-center text-[#FF5C7F]">
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white">
                    {item.name}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed mt-1">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Deep Topic Expertise (3 Visual Pillars) */}
        <div>
          <div className="max-w-2xl mb-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55] mb-2">
              {data.depthEyebrow}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              {data.depthTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {data.pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="kd-brand-glass kd-obsidian-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="kd-icon-box h-11 w-11 rounded-xl flex items-center justify-center text-[#FF4D73]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                        {pillar.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed mt-2">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-white/10">
                    {pillar.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#FF4D73] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
