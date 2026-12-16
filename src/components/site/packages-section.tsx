"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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

function PlanBadgeIcon({ id }: { id: GrowthPackage["id"] }) {
  if (id === "launch-plan") return <Rocket className="h-5 w-5 text-white" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-5 w-5 text-white" />;
  return <Zap className="h-5 w-5 text-white" />;
}

export default function PackagesSection({
  compactHeading = false,
}: {
  compactHeading?: boolean;
}) {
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Monthly Packages · Compare Side-by-Side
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
            Full Comparison Table
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {GROWTH_PACKAGES.map((pkg, idx) => {
            const isPopular = Boolean(pkg.featured);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7 transition-all ${
                  isPopular
                    ? "kd-obsidian-card border-[#FF5C7F]/65 bg-gradient-to-b from-[#4f0818]/45 via-[#180308]/85 to-[#060204]/95 shadow-[0_24px_76px_rgba(214,27,68,0.28)] lg:-translate-y-2"
                    : "kd-obsidian-card border-white/15 hover:border-white/30"
                }`}
              >
                <div className="space-y-6">
                  {/* Top Badge + Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        isPopular
                          ? "bg-gradient-to-br from-[#FF4D73] to-[#B01235] shadow-[0_8px_24px_rgba(214,27,68,0.45)]"
                          : "bg-white/[0.08] border border-white/15"
                      }`}
                    >
                      <PlanBadgeIcon id={pkg.id} />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-semibold ${
                        isPopular
                          ? "bg-[#D61B44]/28 border border-[#FF5C7F]/55 text-[#FFD4DE]"
                          : "bg-white/[0.06] border border-white/14 text-white/70"
                      }`}
                    >
                      {isPopular && <Sparkles className="h-3 w-3" />}
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Plan Name & Audience */}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8CA4] mb-1">
                      {pkg.audienceTag}
                    </p>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-white/65 mt-2 leading-relaxed line-clamp-2">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="pb-5 border-b border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-white tabular-nums">
                        {pkg.startingPrice}
                      </span>
                      <span className="font-mono text-xs uppercase text-[#FF6B8A] font-semibold">
                        / month
                      </span>
                    </div>
                    <p className="text-xs text-white/55 mt-1.5">
                      {pkg.priceSublabel}
                    </p>
                  </div>

                  {/* Included Items Checklist */}
                  <ul className="space-y-3.5">
                    {pkg.visualItems.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center border ${
                            isPopular
                              ? "bg-emerald-400/20 border-emerald-400/55 text-emerald-300"
                              : "bg-white/[0.06] border-white/20 text-[#FF5C7F]"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.8]" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white leading-snug">
                            {item.title}
                          </p>
                          <p className="text-xs text-white/55 mt-0.5 leading-snug">
                            {item.meta}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer CTA */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openModalWithService(pkg.contactOptionValue)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all cursor-pointer ${
                      isPopular
                        ? "bg-white hover:bg-white/92 text-[#050203] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                        : "bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white shadow-[0_8px_24px_rgba(214,27,68,0.3)]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-[11px] text-white/45">
                    {pkg.commitmentNote}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Custom Plan & 100% Free Consultation Strip */}
        <div className="mt-7 kd-obsidian-card rounded-2xl sm:rounded-3xl border-white/14 p-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="h-10 w-10 rounded-xl bg-[#D61B44]/20 border border-[#FF5C7F]/40 flex items-center justify-center text-[#FF5C7F] shrink-0">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display font-bold text-base sm:text-lg text-white">
                Need a Custom Plan or Free Advice?
              </p>
              <p className="text-xs sm:text-sm text-white/65">
                Pick individual services (SEO, Website Care, Social, or Ads) —{" "}
                <strong className="text-white">
                  100% Free Strategy Consultation
                </strong>{" "}
                included.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                openModalWithService("Free 30-Min Strategy Consultation")
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.06] hover:bg-white/[0.14] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#FF5C7F]" />
              Free Call
            </button>
            <button
              type="button"
              onClick={() =>
                openModalWithService("Custom Plan — Pick Individual Services")
              }
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Request Custom Plan
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
