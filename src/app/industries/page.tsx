import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  PhoneCall,
  TrendingUp,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import FinalCTA from "@/components/site/final-cta";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title:
    "Industries We Serve — Marketing for Roofers, Electricians, Plumbers, HVAC & Remodelers",
  description:
    "Katella Digital helps roofers, electricians, plumbers, HVAC, and home remodeling contractors get more calls and leads from local homeowners. Backed by 25+ SEO and paid marketing projects across California, Texas, Ohio, Virginia, Missouri, and Illinois.",
  alternates: { canonical: "/industries" },
};

const CORE_TRADES = [
  {
    slug: "roofing",
    name: "Roofing Contractors",
    shortLabel: "Roofers",
    image: "/images/professionals/roofer.webp",
    headline: "High-ticket roof replacements & storm repair calls",
    desc: "We position your roofing company at the top of Google Search, Google Maps, and local ads when homeowners search for roof inspections, leak repairs, and full replacements.",
    points: [
      "Local Map Pack & city-page SEO for roofing keywords",
      "High-intent Google Ads for emergency & replacement leads",
      "Before/after project galleries that convert homeowners",
    ],
  },
  {
    slug: "electrical",
    name: "Electrical Contractors",
    shortLabel: "Electricians",
    image: "/images/professionals/electrician.webp",
    headline: "Consistent panel upgrades, EV charger & service calls",
    desc: "Turn local homeowner searches into booked electrical jobs — from emergency troubleshooting to EV charger installations and full home rewiring.",
    points: [
      "Service-specific SEO for residential electrical work",
      "Targeted paid search & Local Services visibility",
      "Trust-building website design with fast quote forms",
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing Contractors",
    shortLabel: "Plumbers",
    image: "/images/professionals/plumber.webp",
    headline: "Urgent drain, water heater & repiping homeowner calls",
    desc: "Capture homeowners the moment a pipe bursts or a water heater fails with fast-loading mobile pages, call-first Google Ads, and Google Maps dominance.",
    points: [
      "24/7 emergency & residential plumbing search capture",
      "Mobile call-first landing pages built for speed",
      "Review & local authority growth across your service area",
    ],
  },
  {
    slug: "hvac",
    name: "HVAC Contractors",
    shortLabel: "HVAC",
    image: "/images/professionals/hvac.webp",
    headline: "Year-round AC, heating & system replacement leads",
    desc: "Keep your technicians booked through peak summer, winter, and shoulder seasons with local SEO, seasonal paid campaigns, and steady social proof.",
    points: [
      "Seasonal AC & furnace repair/install ad campaigns",
      "Local SEO across surrounding suburbs & zip codes",
      "Maintenance plan & replacement lead generation",
    ],
  },
  {
    slug: "general-remodeling",
    name: "Home Remodeling Contractors",
    shortLabel: "Remodelers",
    image: "/images/professionals/remodeler.webp",
    headline: "Qualified kitchen, bath & whole-home remodel inquiries",
    desc: "Attract homeowners planning serious renovations with portfolio-driven websites, local search authority, and visual social media storytelling.",
    points: [
      "Kitchen, bath & addition project showcase funnels",
      "Meta & Google Ads targeting local homeowners",
      "Clear monthly call, lead, and 3-month ROI reporting",
    ],
  },
];

const PROVEN_STATES = [
  "California",
  "Texas",
  "Ohio",
  "Virginia",
  "Missouri",
  "Illinois",
];

const GROWTH_PILLARS = [
  {
    title: "Local SEO & Google Maps",
    desc: "Rank in the top 3 Map Pack results and AI search answers so local homeowners call you before competitors.",
  },
  {
    title: "Conversion-First Websites",
    desc: "Fast, mobile-ready contractor websites engineered around click-to-call buttons, trust badges, and quote requests.",
  },
  {
    title: "Google & Meta Lead Ads",
    desc: "Targeted search and social ad campaigns focused on qualified homeowner calls — not wasted clicks.",
  },
  {
    title: "Social Proof & Reporting",
    desc: "Consistent project showcases plus transparent monthly lead tracking and 3-month performance reviews.",
  },
];

export default function IndustriesPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-mono text-white/50 mb-8"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/35" />
            <span className="text-[#FF4D73]">Industries</span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73]">
              Built for Home Remodeling &amp; Trade Contractors
            </p>
            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[62px] text-white">
              More calls &amp; leads from local homeowners
              <span className="text-[#EB0F38]">.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">
              We partner exclusively with roofers, electricians, plumbers, HVAC
              teams, and home remodeling contractors — using targeted Local SEO,
              high-converting websites, social media, and Google &amp; Meta Ads
              to bring steady estimate requests from homeowners in your service
              area.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/packages"
                className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
              >
                <span>Start $1,000 Growth Pilot</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF5C7F]/45 bg-gradient-to-r from-[#2c0511]/85 via-[#49091c]/75 to-[#1f040c]/85 px-6 py-3.5 text-sm font-semibold text-white hover:border-[#FF5C7F]/80 transition-all"
              >
                <span>Book Free Strategy Call</span>
                <ArrowRight className="h-4 w-4 text-[#FF5C7F]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Track Record & Multi-State Experience */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73]">
                  Proven US Contractor Experience
                </p>
                <h2 className="font-display font-bold tracking-[-0.03em] text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                  Backed by 25+ SEO &amp; paid marketing projects across 6 US
                  markets.
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  Before launching Katella Digital, our founder led 25+ SEO and
                  paid marketing campaigns for home remodeling and trade
                  contractors across competitive US markets — learning firsthand
                  what makes local homeowners pick up the phone and book an
                  estimate.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {PROVEN_STATES.map((state) => (
                    <span
                      key={state}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5C7F]/35 bg-[#EB0F38]/12 px-3.5 py-1.5 font-mono text-xs text-white/90"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#FF4D73]" />
                      {state}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="kd-glass-tile rounded-2xl p-5 space-y-1.5">
                  <TrendingUp className="h-5 w-5 text-[#FF4D73] mb-2" />
                  <p className="font-display font-extrabold text-3xl text-white">
                    25+
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF8CA4]">
                    SEO &amp; Paid Projects
                  </p>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Hands-on contractor campaigns delivered across 6 US states.
                  </p>
                </div>

                <div className="kd-glass-tile rounded-2xl p-5 space-y-1.5">
                  <PhoneCall className="h-5 w-5 text-[#FF4D73] mb-2" />
                  <p className="font-display font-extrabold text-3xl text-white">
                    6 States
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF8CA4]">
                    Local Homeowner Leads
                  </p>
                  <p className="text-xs text-white/60 leading-relaxed">
                    CA, TX, OH, VA, MO &amp; IL contractor search &amp; ad
                    markets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Core Trade Industries */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73] mb-3">
              Core Contractor Trades
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl lg:text-[44px] text-white leading-tight">
              Industries we help grow every month.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_TRADES.map((trade) => (
              <article
                key={trade.slug}
                className="group kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#070204]">
                  <img
                    src={trade.image}
                    alt={`${trade.name} — Katella Digital`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080204] via-[#080204]/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#FF5C7F]/45 bg-[#080204]/80 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8CA4]">
                    {trade.shortLabel}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {trade.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#FF8CA4]">
                      {trade.headline}
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {trade.desc}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {trade.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#FF4D73] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#FF8CA4] hover:text-white transition-colors pt-2"
                  >
                    <span>See {trade.shortLabel} Growth Plans</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Bring Homeowner Calls & Leads */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73] mb-3">
              How We Generate Calls
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
              Built to turn local searches into booked jobs.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GROWTH_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#FF5C7F]">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </PageShell>
  );
}
