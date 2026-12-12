"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Search,
  Globe,
  Share2,
  Megaphone,
} from "lucide-react";
import { CORE_SERVICES, type CoreServiceSlug } from "@/data/packages";

const SERVICE_ICONS: Record<CoreServiceSlug, typeof Search> = {
  seo: Search,
  "website-maintenance": Globe,
  "social-media-management": Share2,
  "paid-ads": Megaphone,
};

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = CORE_SERVICES[activeIndex];
  const ActiveIcon = SERVICE_ICONS[active.slug];

  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-3">
              Only 4 Core Services · Zero Bloat
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-4xl lg:text-[46px] text-white">
              Everything inside our packages, explained simply.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-white/80 hover:text-white transition-colors shrink-0"
          >
            Packages &amp; Services Hub
            <ArrowRight className="h-4 w-4 text-[#FF5C7F]" />
          </Link>
        </div>

        {/* Interactive 01-04 list + sticky preview panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 4 interactive service rows */}
          <div className="lg:col-span-7 space-y-3">
            {CORE_SERVICES.map((svc, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? "kd-obsidian-card border-white/28 shadow-[0_16px_44px_rgba(0,0,0,0.55)]"
                      : "bg-[#060204]/65 border-white/10 hover:border-white/22 hover:bg-[#090306]/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? "text-[#FF5C7F]" : "text-white/40"
                        }`}
                      >
                        {svc.no}
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                        {svc.name}
                      </h3>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "text-white translate-x-0.5"
                          : "text-white/35"
                      }`}
                    />
                  </div>

                  {isSelected && (
                    <div className="mt-3.5 pl-8 space-y-3">
                      <p className="text-sm text-white/70 leading-relaxed">
                        {svc.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {svc.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right sticky featured detail panel (SERVICE 0X / 04) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-9 min-h-[380px] flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#9E1432]/22 blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 flex flex-col justify-between h-full space-y-7"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="h-12 w-12 rounded-2xl bg-[#D61B44] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(214,27,68,0.35)]">
                        <ActiveIcon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/55">
                        SERVICE {active.no} / 04
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                      {active.name}
                    </h3>

                    <p className="text-sm sm:text-base text-white/72 leading-relaxed">
                      {active.contractorAngle}
                    </p>

                    <div className="pt-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                        Included in
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {active.includedInPackages.map((pkgName) => (
                          <span
                            key={pkgName}
                            className="rounded-full border border-[#FF5C7F]/35 bg-[#D61B44]/15 px-3 py-1 text-xs font-semibold text-[#FFD0DA]"
                          >
                            {pkgName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <Link
                      href={active.path}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-white/90 text-[#050203] px-5 py-2.5 text-sm font-semibold transition-colors"
                    >
                      Service details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("open-contact-modal", {
                            detail: { service: active.name },
                          })
                        )
                      }
                      className="text-xs font-mono uppercase tracking-[0.16em] text-white/65 hover:text-white transition-colors cursor-pointer"
                    >
                      Free Consult
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
