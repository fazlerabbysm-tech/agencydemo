"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { GROWTH_PACKAGES, type GrowthPackage } from "@/data/packages";

type TabId = GrowthPackage["id"] | "custom";

const TABS: {
  id: TabId;
  label: string;
  priceTag: string;
  popular?: boolean;
}[] = [
  { id: "launch-plan", label: "Launch", priceTag: "$1,250/mo" },
  {
    id: "growth-plan",
    label: "Growth Pilot",
    priceTag: "$1,000/mo",
    popular: true,
  },
  { id: "scale-plan", label: "Scale", priceTag: "$2,500/mo" },
  { id: "custom", label: "Custom", priceTag: "Tailored" },
];

function PlanBadgeIcon({ id }: { id: TabId }) {
  if (id === "launch-plan") return <Rocket className="h-6 w-6 text-white" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-6 w-6 text-white" />;
  if (id === "scale-plan") return <Zap className="h-6 w-6 text-white" />;
  return <SlidersHorizontal className="h-6 w-6 text-white" />;
}

export default function PackagesSection({
  compactHeading = false,
}: {
  compactHeading?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("growth-plan");

  const activePackage = GROWTH_PACKAGES.find((p) => p.id === activeTab);

  const openModalWithService = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="packages"
      data-shape="prism"
      data-ax="0.80"
      data-ay="0.50"
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Monthly Packages
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-white ${
                compactHeading
                  ? "text-3xl sm:text-4xl lg:text-[46px]"
                  : "text-3xl sm:text-4xl lg:text-[50px]"
              }`}
            >
              Simple Monthly Plans
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            Compare All 3 Plans
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Larger Interactive 4-Tab Pricing Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 rounded-2xl sm:rounded-3xl border border-white/14 bg-[#060204]/82 p-2 mb-6 sm:mb-8">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl sm:rounded-2xl px-4 py-3.5 sm:py-4 text-center transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#D61B44] to-[#A81436] text-white shadow-[0_8px_24px_rgba(214,27,68,0.42)]"
                    : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <span className="block font-display font-bold text-sm sm:text-base leading-tight">
                  {tab.label}
                </span>
                <span
                  className={`block font-mono text-xs sm:text-sm mt-1 ${
                    active ? "text-white/95 font-semibold" : "text-white/50"
                  }`}
                >
                  {tab.priceTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Generous Active Plan Spotlight Card */}
        <div className="kd-obsidian-card rounded-3xl overflow-hidden border-white/18 shadow-[0_24px_76px_rgba(0,0,0,0.58)]">
          <AnimatePresence mode="wait">
            {activePackage ? (
              <motion.div
                key={activePackage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Price & Plan Summary */}
                <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 bg-gradient-to-br from-[#520819]/45 via-[#180309]/75 to-[#050203]/95 border-b lg:border-b-0 lg:border-r border-white/12 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="h-13 w-13 rounded-2xl bg-[#D61B44] border border-[#FF6B8A]/55 flex items-center justify-center shadow-[0_10px_26px_rgba(214,27,68,0.42)]">
                        <PlanBadgeIcon id={activePackage.id} />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5C7F]/45 bg-[#D61B44]/22 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFD0DA]">
                        {activePackage.featured && (
                          <Sparkles className="h-3.5 w-3.5 text-[#FF5C7F]" />
                        )}
                        {activePackage.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                        {activePackage.name}
                      </h3>
                      <p className="text-sm sm:text-base text-white/70 mt-2 leading-relaxed">
                        {activePackage.tagline}
                      </p>
                    </div>

                    <div className="pt-2 flex items-baseline gap-2.5">
                      <span className="font-display font-extrabold text-5xl sm:text-6xl text-white tracking-tight tabular-nums leading-none">
                        {activePackage.startingPrice}
                      </span>
                      <span className="font-mono text-sm sm:text-base uppercase tracking-[0.14em] text-[#FF6B8A] font-semibold">
                        {activePackage.priceUnit}
                      </span>
                    </div>
                    <p className="text-sm text-white/60">
                      {activePackage.priceSublabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openModalWithService(activePackage.contactOptionValue)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-6 py-4 text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                    >
                      <span>{activePackage.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/22 bg-white/[0.06] hover:bg-white/[0.14] px-5 py-4 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                    >
                      <Calendar className="h-4 w-4 text-[#FF6B8A]" />
                      Free Call
                    </Link>
                  </div>
                </div>

                {/* Right 2x2 Visual Included Features Grid */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                        What&apos;s Included · Monthly
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-300 font-semibold">
                        100% Free Consultation
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {activePackage.visualItems.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/12 bg-white/[0.035] p-5 flex items-start gap-3.5"
                        >
                          <span className="mt-0.5 h-7 w-7 rounded-full flex items-center justify-center shrink-0 bg-emerald-400/16 border border-emerald-400/45 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.28)]">
                            <Check className="h-4 w-4 stroke-[3]" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-base font-bold text-white leading-snug">
                              {item.title}
                            </p>
                            <p className="text-sm text-white/62 mt-1 leading-relaxed">
                              {item.meta}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-sm text-white/65">
                    <span>{activePackage.commitmentNote}</span>
                    <Link
                      href="/packages"
                      className="font-semibold text-white hover:text-[#FF5C7F] transition-colors shrink-0"
                    >
                      Full Comparison Table →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="custom"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300 font-semibold">
                    Custom Plan · 100% Free Consultation
                  </span>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                    Pick only the services you want.
                  </h3>
                  <p className="text-base text-white/70 leading-relaxed max-w-xl">
                    Need only SEO, Website Maintenance, Social Media, or Paid
                    Ads? Build your own monthly scope for home remodeling or any
                    other service industry.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {[
                      "SEO & Local Search",
                      "Website & Maintenance",
                      "Social Media",
                      "Google & Social Ads",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/16 bg-white/[0.05] px-4 py-1.5 text-sm font-medium text-white/90"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      openModalWithService(
                        "Custom Plan — Pick Individual Services"
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-7 py-4 text-base font-bold transition-colors cursor-pointer"
                  >
                    Build Custom Plan
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/22 bg-white/[0.06] hover:bg-white/[0.14] px-7 py-4 text-sm font-semibold text-white transition-colors"
                  >
                    <Calendar className="h-4 w-4 text-[#FF6B8A]" />
                    Book Free 30-Min Consultation
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
