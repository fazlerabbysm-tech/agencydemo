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
    label: "Growth",
    priceTag: "$1,000/mo",
    popular: true,
  },
  { id: "scale-plan", label: "Scale", priceTag: "$2,500/mo" },
  { id: "custom", label: "Custom", priceTag: "Tailored" },
];

function PlanBadgeIcon({ id }: { id: TabId }) {
  if (id === "launch-plan") return <Rocket className="h-5 w-5 text-white" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-5 w-5 text-white" />;
  if (id === "scale-plan") return <Zap className="h-5 w-5 text-white" />;
  return <SlidersHorizontal className="h-5 w-5 text-white" />;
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
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/65 mb-2">
              <span className="h-[2px] w-5 bg-[#D61B44] inline-block" />
              Monthly Packages
            </p>
            <h2
              className={`font-display font-bold tracking-[-0.03em] leading-[1.06] text-white ${
                compactHeading
                  ? "text-2xl sm:text-4xl"
                  : "text-2xl sm:text-4xl"
              }`}
            >
              Simple Monthly Plans
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            Compare All 3 Plans
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Sleek Interactive 4-Tab Pricing Switcher */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2 rounded-2xl border border-white/12 bg-[#060204]/80 p-1.5 mb-5">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl px-2 py-2.5 sm:px-4 sm:py-3 text-center transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-[#D61B44] to-[#A81436] text-white shadow-[0_6px_20px_rgba(214,27,68,0.4)]"
                    : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <span className="block font-display font-bold text-xs sm:text-sm leading-tight">
                  {tab.label}
                </span>
                <span
                  className={`block font-mono text-[10px] sm:text-[11px] mt-0.5 ${
                    active ? "text-white/90" : "text-white/45"
                  }`}
                >
                  {tab.priceTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Active Plan Spotlight Card (zero vertical bloat!) */}
        <div className="kd-obsidian-card rounded-3xl overflow-hidden border-white/16">
          <AnimatePresence mode="wait">
            {activePackage ? (
              <motion.div
                key={activePackage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Price & Plan Summary */}
                <div className="lg:col-span-5 p-6 sm:p-8 bg-gradient-to-br from-[#520819]/45 via-[#180309]/70 to-[#050203]/95 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="h-11 w-11 rounded-2xl bg-[#D61B44] border border-[#FF6B8A]/50 flex items-center justify-center shadow-[0_8px_22px_rgba(214,27,68,0.4)]">
                        <PlanBadgeIcon id={activePackage.id} />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#FF5C7F]/40 bg-[#D61B44]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFD0DA]">
                        {activePackage.featured && (
                          <Sparkles className="h-3 w-3 text-[#FF5C7F]" />
                        )}
                        {activePackage.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                        {activePackage.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/65 mt-1.5 leading-relaxed">
                        {activePackage.tagline}
                      </p>
                    </div>

                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight tabular-nums leading-none">
                        {activePackage.startingPrice}
                      </span>
                      <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#FF6B8A] font-semibold">
                        {activePackage.priceUnit}
                      </span>
                    </div>
                    <p className="text-xs text-white/55">
                      {activePackage.priceSublabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openModalWithService(activePackage.contactOptionValue)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{activePackage.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-4 py-3 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#FF6B8A]" />
                      Free Call
                    </Link>
                  </div>
                </div>

                {/* Right 2x2 Visual Included Features Grid */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45">
                        What&apos;s Included · Monthly
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 font-semibold">
                        100% Free Consultation
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {activePackage.visualItems.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-start gap-3"
                        >
                          <span className="mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 bg-emerald-400/15 border border-emerald-400/45 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.25)]">
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs text-white/55 mt-0.5 leading-relaxed">
                              {item.meta}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 font-semibold">
                    Custom Plan · 100% Free Consultation
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    Pick only the services you want.
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed max-w-xl">
                    Need only SEO, Website Maintenance, Social Media, or Paid
                    Ads? Build your own monthly scope for home remodeling or any
                    other service industry.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      "SEO & Local Search",
                      "Website & Maintenance",
                      "Social Media",
                      "Google & Social Ads",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/85"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openModalWithService(
                        "Custom Plan — Pick Individual Services"
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
                  >
                    Build Custom Plan
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-6 py-3.5 text-xs font-semibold text-white transition-colors"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#FF6B8A]" />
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
