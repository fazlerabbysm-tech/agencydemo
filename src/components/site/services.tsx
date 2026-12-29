"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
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

function ServiceFocusCard({
  svc,
  idx,
  total,
  scrollYProgress,
}: {
  svc: CoreServiceDetail;
  idx: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
  const center = total > 1 ? idx / (total - 1) : 0.5;
  const spread = 0.36;
  const glowSpread = 0.2;

  const scaleInput =
    idx === 0
      ? [0, Math.min(1, spread)]
      : idx === total - 1
        ? [Math.max(0, 1 - spread), 1]
        : [Math.max(0, center - spread), center, Math.min(1, center + spread)];
  const scaleOutput =
    idx === 0
      ? [1.04, 0.92]
      : idx === total - 1
        ? [0.92, 1.04]
        : [0.92, 1.04, 0.92];
  const opacityOutput =
    idx === 0
      ? [1, 0.65]
      : idx === total - 1
        ? [0.65, 1]
        : [0.65, 1, 0.65];

  const glowInput =
    idx === 0
      ? [0, Math.min(1, glowSpread)]
      : idx === total - 1
        ? [Math.max(0, 1 - glowSpread), 1]
        : [
            Math.max(0, center - glowSpread),
            center,
            Math.min(1, center + glowSpread),
          ];
  const glowOutput =
    idx === 0 ? [1, 0] : idx === total - 1 ? [0, 1] : [0, 1, 0];

  const scale = useTransform(scrollYProgress, scaleInput, scaleOutput);

  const opacity = useTransform(scrollYProgress, scaleInput, opacityOutput);

  const glowOpacity = useTransform(scrollYProgress, glowInput, glowOutput);

  return (
    <motion.div
      style={{ scale, opacity }}
      className="relative shrink-0 w-[480px] lg:w-[560px] will-change-transform"
    >
      {/* Active Crimson Focus Ring */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute -inset-[2px] rounded-[26px] bg-gradient-to-r from-[#FF5C7F]/70 via-[#D61B44]/60 to-[#FF5C7F]/70 blur-[2px]"
      />

      <Link
        href={svc.path}
        className="group relative block rounded-3xl overflow-hidden border border-white/18 bg-[#070204] aspect-[16/10] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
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
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] text-white tracking-tight">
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
    </motion.div>
  );
}

export default function Services() {
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(900);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxX(Math.max(0, overflow));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: scrollSectionRef,
    offset: ["start start", "end end"],
  });

  // Move track smoothly from right to left and stop flush with right edge (zero empty gap)
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -maxX]);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="relative"
    >
      {/* Desktop: Sticky Right-to-Left Scroll Showcase with Center Focus Zoom */}
      <div
        ref={scrollSectionRef}
        className="hidden md:block relative h-[195vh]"
      >
        <div className="sticky top-14 min-h-[calc(100vh-3.5rem)] flex flex-col justify-center overflow-hidden py-8">
          {/* Header */}
          <div className="mx-auto w-full max-w-[1440px] px-8 md:px-12 mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
                <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
                What we do · Scroll to explore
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

          {/* Horizontal Moving Track (Contained inside section bounds) */}
          <div className="mx-auto w-full max-w-[1440px] px-8 md:px-12">
            <div ref={viewportRef} className="w-full overflow-hidden py-4">
              <motion.div
                ref={trackRef}
                style={{ x: trackX }}
                className="flex items-center gap-6 lg:gap-8 w-max px-2 will-change-transform"
              >
                {CORE_SERVICES.map((svc, idx) => (
                  <ServiceFocusCard
                    key={svc.slug}
                    svc={svc}
                    idx={idx}
                    total={CORE_SERVICES.length}
                    scrollYProgress={scrollYProgress}
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* Bottom Scroll Progress Track */}
          <div className="mx-auto w-full max-w-[1440px] px-8 md:px-12 mt-10 flex items-center justify-between gap-6">
            <div className="h-1 flex-1 max-w-md rounded-full bg-white/10 overflow-hidden">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-[#D61B44] to-[#FF5C7F]"
              />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
              01 — 04 Core Services
            </p>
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
