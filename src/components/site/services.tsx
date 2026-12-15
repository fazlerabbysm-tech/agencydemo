"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Globe, Megaphone, Search, Share2 } from "lucide-react";

const SERVICES = [
  {
    no: "01",
    slug: "website-maintenance",
    title: "Web Development",
    headline: "High-converting contractor sites built to book estimates.",
    image: "/images/service-web-app-dev.webp",
    bullets: [
      "Mobile-first speed & click-to-call layout",
      "Before/after project galleries & service-area pages",
      "Ongoing hosting, security & conversion updates",
    ],
    path: "/services/website-maintenance",
  },
  {
    no: "02",
    slug: "seo",
    title: "Local & Organic SEO",
    headline: "Rank #1 in Google Maps across your highest-value cities.",
    image: "/images/service-local-seo.webp",
    bullets: [
      "Google Business Profile & Map Pack optimization",
      "City + trade landing pages (Roofing, HVAC, Plumbing)",
      "Monthly ranking & tracked call attribution",
    ],
    path: "/services/seo",
  },
  {
    no: "03",
    slug: "paid-ads",
    title: "PPC & Paid Ads",
    headline: "High-intent Google Search & Meta leads on demand.",
    image: "/images/service-google-ads.webp",
    bullets: [
      "Exact-match search campaigns with zero wasted clicks",
      "Retargeting ads for unfinished remodel & roof quotes",
      "Tracked cost-per-lead & 3-month ROAS reviews",
    ],
    path: "/services/paid-ads",
  },
  {
    no: "04",
    slug: "social-media-management",
    title: "Social Media Management",
    headline: "Turn finished jobs into neighborhood trust & referrals.",
    image: "/images/service-social-media.webp",
    bullets: [
      "Consistent before-and-after job showcases",
      "Instagram, Facebook & Google Business posting",
      "Local brand authority that closes higher-ticket bids",
    ],
    path: "/services/social-media-management",
  },
];

function ServiceIcon({ slug }: { slug: string }) {
  if (slug === "website-maintenance") return <Globe className="h-4 w-4" />;
  if (slug === "seo") return <Search className="h-4 w-4" />;
  if (slug === "paid-ads") return <Megaphone className="h-4 w-4" />;
  return <Share2 className="h-4 w-4" />;
}

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-2">
              4 Core Services
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-neutral-950">
              One focused system for contractor growth
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 hover:text-[#D61B44] transition-colors shrink-0"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive 2-Column Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left — Interactive Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {SERVICES.map((svc, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    active
                      ? "bg-[#0B090A] text-white border-[#0B090A] shadow-lg"
                      : "bg-[#FAF9F6] text-neutral-800 border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? "text-[#FF5C7F]" : "text-[#D61B44]"
                      }`}
                    >
                      {svc.no}
                    </span>
                    <div>
                      <p className="font-display font-bold text-lg">
                        {svc.title}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#D61B44] text-white"
                        : "bg-white border border-neutral-200 text-neutral-600"
                    }`}
                  >
                    <ServiceIcon slug={svc.slug} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right — Rich Visual Preview Panel */}
          <div className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-[#FAF9F6] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 relative min-h-[220px] bg-neutral-200">
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D61B44] font-semibold">
                  {current.no} · {current.title}
                </span>
                <h3 className="font-display font-bold text-2xl text-neutral-950 leading-snug">
                  {current.headline}
                </h3>
                <ul className="space-y-2.5 pt-1">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-neutral-700"
                    >
                      <Check className="h-4 w-4 text-[#D61B44] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={current.path}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D61B44] hover:text-neutral-950 transition-colors"
              >
                <span>See {current.title} Details</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
