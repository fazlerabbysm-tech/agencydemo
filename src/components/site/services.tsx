"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CORE_SERVICES, type CoreServiceDetail } from "@/data/packages";

const CARD_TITLES: Record<string, [string, string]> = {
  seo: ["SEO &", "Local Search"],
  "website-development": ["Website", "Development"],
  "social-media-management": ["Social Media", "Management"],
  "paid-ads": ["Google &", "Social Ads"],
};

function ServiceCardMedia({ svc }: { svc: CoreServiceDetail }) {
  return (
    <img
      src={svc.heroImage}
      alt={`${svc.name} — Katella Digital`}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function DesktopServiceCard({ svc }: { svc: CoreServiceDetail }) {
  return (
    <div className="relative shrink-0 w-[440px] lg:w-[500px] snap-start">
      <Link
        href={svc.path}
        className="group relative block rounded-3xl overflow-hidden border border-white/18 hover:border-[#FF5C7F]/70 bg-[#070204] aspect-[16/10] shadow-[0_24px_70px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_70px_rgba(214,27,68,0.28)] transition-all duration-300"
      >
        <ServiceCardMedia svc={svc} />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#040102]/90 via-[#040102]/45 to-transparent" />

        {/* Top Badge */}
        <span className="absolute top-4 left-5 rounded-full border border-white/20 bg-[#050203]/75 backdrop-blur-md px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF8CA4]">
          {svc.no} · {svc.shortTitle}
        </span>

        {/* Bottom Content: Clean 1-line headline + Arrow */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-center justify-between gap-4">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-tight text-white tracking-tight truncate">
            {svc.shortTitle}
          </h3>

          <span className="h-11 w-11 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_6px_18px_rgba(214,27,68,0.45)]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const total = CORE_SERVICES.length;
    const targetIdx = ((idx % total) + total) % total;
    const card = el.children[targetIdx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft,
        behavior: "smooth",
      });
      setActiveIdx(targetIdx);
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % CORE_SERVICES.length;
        const el = trackRef.current;
        const card = el?.children[next] as HTMLElement | undefined;
        if (el && card) {
          el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
        }
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="relative"
    >
      {/* Desktop: Interactive Horizontal Showcase with Prev/Next Navigation */}
      <div className="hidden md:block py-12 lg:py-16 overflow-hidden">
        {/* Header + Navigation Arrows */}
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

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToCard(activeIdx - 1)}
                aria-label="Previous service"
                className="h-10 w-10 rounded-full border border-white/20 bg-white/[0.06] hover:bg-[#EB0F38] hover:border-[#FF5C7F] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(activeIdx + 1)}
                aria-label="Next service"
                className="h-10 w-10 rounded-full border border-white/20 bg-white/[0.06] hover:bg-[#EB0F38] hover:border-[#FF5C7F] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <Link
              href="/services"
              className="text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors ml-2"
            >
              All Details →
            </Link>
          </div>
        </div>

        {/* Scrollable Horizontal Cards Track */}
        <div
          className="mx-auto w-full max-w-[1440px] px-8 md:px-12 relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            onScroll={() => {
              const el = trackRef.current;
              if (!el) return;
              const children = Array.from(el.children) as HTMLElement[];
              let closest = 0;
              let minDiff = Infinity;
              children.forEach((child, i) => {
                const diff = Math.abs(child.offsetLeft - el.scrollLeft);
                if (diff < minDiff) {
                  minDiff = diff;
                  closest = i;
                }
              });
              setActiveIdx(closest);
            }}
            className="flex gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory py-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CORE_SERVICES.map((svc) => (
              <DesktopServiceCard key={svc.slug} svc={svc} />
            ))}
          </div>

          {/* Interactive Dot Indicators */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {CORE_SERVICES.map((svc, idx) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`View ${svc.shortTitle}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIdx === idx
                    ? "w-7 bg-[#EB0F38]"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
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
              "website-development": "Website Dev",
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
