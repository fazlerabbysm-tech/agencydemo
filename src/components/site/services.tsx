"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface EditorialServiceItem {
  no: string;
  slug: string;
  title: string;
  href: string;
  tagline: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  plans: string;
}

const EDITORIAL_SERVICES: EditorialServiceItem[] = [
  {
    no: "01",
    slug: "website-maintenance",
    title: "Web Development",
    href: "/services/website-maintenance",
    tagline:
      "Fast, mobile-first contractor websites & ongoing care engineered to turn homeowner traffic into booked estimates.",
    outcome: "New builds + monthly speed, security & photo updates",
    metric: "< 1.2s",
    metricLabel: "Mobile Load Target",
    image: "/images/editorial/hero-roofing.jpg",
    imageAlt: "Custom contractor web showcase featuring a remodeled residence",
    plans: "Launch · Growth · Scale",
  },
  {
    no: "02",
    slug: "seo",
    title: "Local & Organic SEO",
    href: "/services/seo",
    tagline:
      "Own Google Search, the Google Maps 3-Pack, and AI search results across every city and trade you serve.",
    outcome: "Google Business Profile, service-area pages & local authority",
    metric: "Top 3",
    metricLabel: "Google Maps Pack Focus",
    image: "/images/editorial/kitchen-remodel.jpg",
    imageAlt: "Luxury kitchen remodel showcasing high-intent remodeling SEO",
    plans: "Launch · Growth · Scale",
  },
  {
    no: "03",
    slug: "paid-ads",
    title: "PPC & Paid Ads",
    href: "/services/paid-ads",
    tagline:
      "Exact-match Google Search Ads, LSA & Meta lead campaigns that put qualified estimates on your calendar this week.",
    outcome: "Tracked phone calls, negative keyword protection & weekly tuning",
    metric: "3.8x",
    metricLabel: "Booked Job Lift",
    image: "/images/editorial/plumbing-hvac.jpg",
    imageAlt: "Modern bath & mechanical comfort installation for paid lead ads",
    plans: "Scale · Custom",
  },
  {
    no: "04",
    slug: "social-media-management",
    title: "Social Media Management",
    href: "/services/social-media-management",
    tagline:
      "Done-for-you before-and-after project showcases & reels that make homeowners trust your crew before they ever call.",
    outcome: "Consistent Instagram & Facebook authority without leaving the job site",
    metric: "100%",
    metricLabel: "Done-For-You Cadence",
    image: "/images/editorial/electrical-exterior.jpg",
    imageAlt: "Completed evening residential lighting showcase for social reels",
    plans: "Launch · Growth · Scale",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = EDITORIAL_SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 border-b border-[#F7F3F4]/10"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#F7F3F4]/12">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
              01 / Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[56px] tracking-[-0.035em] leading-[1.03] text-[#F7F3F4]">
              Four Core{" "}
              <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
                Disciplines.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-sm text-[#A99DA0] max-w-xs leading-relaxed">
              Every service connects directly to booked calls, transparent
              tracking, and compounding local authority.
            </p>
            <Link
              href="/services"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F3F4] hover:text-[#FF5C7F] shrink-0 transition-colors"
            >
              <span>All Services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Interactive Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-6 items-start">
          {/* Left — Numbered Service Index */}
          <div className="lg:col-span-7 divide-y divide-[#F7F3F4]/10">
            {EDITORIAL_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group relative py-8 sm:py-9 transition-colors"
                >
                  {/* Active Crimson Indicator Line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300 ${
                      isActive ? "bg-[#E81C49] opacity-100" : "bg-transparent opacity-0"
                    }`}
                  />

                  <Link
                    href={service.href}
                    className={`block transition-all duration-300 ${
                      isActive ? "pl-5 sm:pl-7" : "pl-0 hover:pl-4"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span
                          className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                            isActive ? "text-[#FF5C7F]" : "text-[#6D6064]"
                          }`}
                        >
                          {service.no}
                        </span>
                        <h3
                          className={`font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.03em] transition-colors ${
                            isActive
                              ? "text-[#F7F3F4]"
                              : "text-[#F7F3F4]/65 group-hover:text-[#F7F3F4]"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "text-[#E81C49] translate-x-0.5 -translate-y-0.5"
                            : "text-[#6D6064] group-hover:text-[#F7F3F4]"
                        }`}
                      />
                    </div>

                    <div className="pl-10 sm:pl-12 mt-3 space-y-2.5">
                      <p className="text-sm sm:text-[15px] text-[#A99DA0] leading-relaxed max-w-xl">
                        {service.tagline}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#6D6064]">
                        <span className="text-[#F7F3F4]/75">
                          {service.outcome}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Included: {service.plans}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right — Sticky Visual Preview Plate */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="border border-[#F7F3F4]/12 bg-[#0A0507]">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#0D0608]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0.2, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040102] via-[#040102]/25 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-5 left-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F7F3F4] bg-[#040102]/80 border border-[#F7F3F4]/15 px-3 py-1.5">
                  {active.no} · {active.title}
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.04em] text-white leading-none">
                      {active.metric}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5C7F] mt-1.5">
                      {active.metricLabel}
                    </p>
                  </div>
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-1.5 bg-[#D61B44] hover:bg-[#E81C49] text-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
