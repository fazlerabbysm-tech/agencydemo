"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES, type CoreServiceDetail } from "@/data/packages";

const CARD_TITLES: Record<string, [string, string]> = {
  seo: ["SEO &", "Local Search"],
  "website-maintenance": ["Website &", "Maintenance"],
  "social-media-management": ["Social Media", "Management"],
  "paid-ads": ["Google &", "Social Ads"],
};

function ServiceCardMedia({ svc }: { svc: CoreServiceDetail }) {
  if (svc.slug === "paid-ads") {
    return (
      <div className="grid grid-cols-2 h-full w-full">
        <img
          src="/images/services/svc-google-ads.png"
          alt="Google Ads — Katella Digital"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <img
          src="/images/services/svc-meta-ads.png"
          alt="Meta Ads — Katella Digital"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 border-l border-white/10"
        />
      </div>
    );
  }
  return (
    <img
      src={svc.heroImage}
      alt={`${svc.name} — Katella Digital`}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function DesktopServiceCard({ svc }: { svc: CoreServiceDetail }) {
  const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
  return (
    <div className="relative shrink-0 w-[440px] lg:w-[500px] mr-6 lg:mr-8">
      <Link
        href={svc.path}
        className="group relative block rounded-3xl overflow-hidden border border-white/18 hover:border-[#FF5C7F]/70 bg-[#070204] aspect-[16/10] shadow-[0_24px_70px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_70px_rgba(214,27,68,0.28)] transition-all duration-300"
      >
        <ServiceCardMedia svc={svc} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/95 via-[#1c0309]/45 to-transparent" />

        {/* Top Badge */}
        <span className="absolute top-5 left-6 rounded-full border border-white/20 bg-[#050203]/80 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF8CA4]">
          {svc.no} · {svc.shortTitle}
        </span>

        {/* Bottom Content */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-[1.08] text-white tracking-tight">
              <span className="block">{line1}</span>
              {line2 && <span className="block">{line2}</span>}
            </h3>
            <p className="text-sm sm:text-base text-white/75 mt-2 line-clamp-1">
              {svc.shortDesc}
            </p>
          </div>

          <span className="h-12 w-12 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_6px_18px_rgba(214,27,68,0.45)]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="relative"
    >
      {/* Desktop: Smooth Dynamic Auto-Moving Showcase (zero scroll-blocking, pauses on hover) */}
      <div className="hidden md:block py-12 lg:py-16 overflow-hidden">
        {/* Header */}
        <div className="mx-auto w-full max-w-[1440px] px-8 md:px-12 mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              What we do
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-4xl lg:text-[52px] text-white">
              Our Core Services
            </h2>
          </div>

          <Link
            href="/services"
            className="text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            All Details →
          </Link>
        </div>

        {/* Continuous Dynamic Horizontal Track (pauses on hover) */}
        <div className="mx-auto w-full max-w-[1440px] px-8 md:px-12">
          <div className="relative overflow-hidden py-3 marquee-pause">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-14 kd-marquee-fade-left z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 kd-marquee-fade-right z-10" />

            <div className="flex w-max marquee-track-left-slow">
              {[...CORE_SERVICES, ...CORE_SERVICES].map((svc, idx) => (
                <DesktopServiceCard
                  key={`${svc.slug}-${idx}`}
                  svc={svc}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Visual 2x2 Service Cards Grid (all 4 visible at a glance, minimal text) */}
      <div className="md:hidden py-10 px-4">
        <div className="flex items-end justify-between gap-3 mb-5">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/70 mb-1.5">
              <span className="h-[2px] w-4 bg-[#D61B44] inline-block" />
              What we do
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[28px] text-white">
              Core Services
            </h2>
          </div>

          <Link
            href="/services"
            className="text-xs font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0 pb-1"
          >
            All Details →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {CORE_SERVICES.map((svc) => {
            const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
            const tagMap: Record<string, string> = {
              seo: "Google & Maps",
              "website-maintenance": "Fast Websites",
              "social-media-management": "Reels & Trust",
              "paid-ads": "Booked Calls",
            };
            return (
              <Link
                key={svc.slug}
                href={svc.path}
                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#0a0205] flex flex-col shadow-[0_14px_34px_rgba(0,0,0,0.6)] active:scale-[0.98] transition-transform"
              >
                {/* Visual Top Image */}
                <div className="relative h-28 w-full overflow-hidden">
                  <ServiceCardMedia svc={svc} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0205] via-black/25 to-transparent" />
                  <span className="absolute top-2 left-2 rounded-full border border-white/20 bg-[#050203]/80 backdrop-blur-md px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FF8CA4]">
                    {tagMap[svc.slug] || svc.shortTitle}
                  </span>
                </div>

                {/* Compact Title + Arrow */}
                <div className="p-3 pt-2 flex-1 flex items-end justify-between gap-2">
                  <h3 className="font-display font-bold text-sm leading-tight text-white">
                    <span className="block">{line1}</span>
                    {line2 && <span className="block">{line2}</span>}
                  </h3>
                  <span className="h-7 w-7 shrink-0 rounded-full bg-[#D61B44] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(214,27,68,0.45)]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
