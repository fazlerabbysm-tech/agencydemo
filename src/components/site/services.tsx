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
  const center = idx / (total - 1);
  const spread = 0.36;

  const scale = useTransform(
    scrollYProgress,
    [center - spread, center, center + spread],
    [0.92, 1.04, 0.92]
  );

  const opacity = useTransform(
    scrollYProgress,
    [center - spread, center, center + spread],
    [0.65, 1, 0.65]
  );

  const glowOpacity = useTransform(
    scrollYProgress,
    [center - 0.2, center, center + 0.2],
    [0, 1, 0]
  );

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

          {/* Horizontal Moving Track */}
          <div ref={viewportRef} className="w-full overflow-hidden py-4">
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="flex items-center gap-6 lg:gap-8 w-max px-[max(2rem,calc((100vw-1440px)/2+3rem))] will-change-transform"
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

      {/* Mobile: Taller, Editorial Moving Service Cards */}
      <div className="md:hidden py-12 overflow-hidden">
        <div className="px-5 flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/70 mb-2">
              <span className="h-[2px] w-5 bg-[#D61B44] inline-block" />
              What we do
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[32px] text-white">
              Our Core Services
            </h2>
          </div>

          <Link
            href="/services"
            className="text-xs font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0 pb-1"
          >
            All Details →
          </Link>
        </div>

        <div className="relative overflow-hidden marquee-pause py-2">
          <div className="flex w-max gap-4 marquee-track-left-slow px-3">
            {[...CORE_SERVICES, ...CORE_SERVICES].map((svc, idx) => {
              const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
              return (
                <Link
                  key={`${svc.slug}-${idx}`}
                  href={svc.path}
                  className="group relative shrink-0 w-[82vw] max-w-[340px] rounded-3xl overflow-hidden border border-white/15 bg-[#0a0205] flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                >
                  {/* Top Visual Media */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <ServiceCardMedia svc={svc} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0205] via-transparent to-black/25" />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#050203]/80 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                      {svc.no} · {svc.shortTitle}
                    </span>
                  </div>

                  {/* Spacious Card Body */}
                  <div className="p-5 pt-3 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display font-extrabold text-2xl leading-[1.12] tracking-tight text-white">
                        {line1} {line2}
                      </h3>
                      <p className="text-sm text-white/70 mt-2 leading-relaxed line-clamp-2">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8CA4] font-semibold">
                        Explore Service
                      </span>
                      <span className="h-9 w-9 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_4px_14px_rgba(214,27,68,0.45)]">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
