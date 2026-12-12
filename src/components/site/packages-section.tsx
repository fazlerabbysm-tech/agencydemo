"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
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

function PlanIcon({ id }: { id: GrowthPackage["id"] }) {
  if (id === "launch-plan") return <Rocket className="h-5 w-5 text-[#FF6B8A]" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-5 w-5 text-white" />;
  return <Zap className="h-5 w-5 text-[#FF6B8A]" />;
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
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        {/* Clean Minimal Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
              Monthly Packages · Pilot to 1-Year Brand Partner
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-white ${
                compactHeading
                  ? "text-3xl sm:text-4xl lg:text-[42px]"
                  : "text-3xl sm:text-4xl lg:text-[48px]"
              }`}
            >
              Simple, clear packages{" "}
              <span className="italic font-light text-[#FF6B8A]">
                for every stage.
              </span>
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/18 bg-white/[0.04] hover:bg-white/[0.1] px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            Compare All 3 Plans
            <ArrowRight className="h-3.5 w-3.5 text-[#FF5C7F]" />
          </Link>
        </div>

        {/* 3 Package Cards matching /packages visual polish with explicit /month */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {GROWTH_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`group relative flex flex-col rounded-3xl p-7 sm:p-8 transition-all duration-300 kd-obsidian-card kd-obsidian-card-hover ${
                pkg.featured
                  ? "border-[#FF5C7F]/55 shadow-[0_24px_76px_rgba(176,22,58,0.28)]"
                  : ""
              }`}
            >
              {pkg.featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF5C7F] to-transparent"
                />
              )}

              {/* Header */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                      pkg.featured
                        ? "bg-[#D61B44] border-[#FF6B8A]/60 shadow-[0_8px_22px_rgba(214,27,68,0.4)]"
                        : "bg-white/[0.04] border-white/14"
                    }`}
                  >
                    <PlanIcon id={pkg.id} />
                  </div>
                  <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#FF6B8A]">
                    Plan {pkg.planNo} · {pkg.audienceTag}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-2xl sm:text-[28px] text-white tracking-tight">
                    {pkg.name}
                  </h3>
                  {pkg.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D61B44]/25 border border-[#FF5C7F]/45 px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#FFD0DA]">
                      <Sparkles className="h-2.5 w-2.5 text-[#FF5C7F]" />
                      Pilot
                    </span>
                  )}
                </div>

                {/* Price + explicit / month */}
                <div className="mt-5 pb-6 border-b border-white/12">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-4xl sm:text-[46px] text-white tracking-tight tabular-nums leading-none">
                      {pkg.startingPrice}
                    </span>
                    <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#FF6B8A] font-semibold">
                      {pkg.priceUnit}
                    </span>
                  </div>
                  <p className="text-xs text-white/55 mt-2">
                    {pkg.priceSublabel}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pkg.pillTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full border bg-white/[0.04] border-white/14 text-white/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Included List — Glowing Emerald Check Circles */}
              <ul className="mt-6 space-y-3.5 flex-1">
                {pkg.visualItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 bg-emerald-400/15 border border-emerald-400/45 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.25)]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <div className="leading-snug min-w-0">
                      <span className="block text-sm font-semibold text-white">
                        {item.title}
                      </span>
                      <span className="block text-xs text-white/55 mt-0.5">
                        {item.meta}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Bottom CTA */}
              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => openModalWithService(pkg.contactOptionValue)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    pkg.featured
                      ? "bg-white hover:bg-white/92 text-[#050203] shadow-[0_10px_28px_rgba(0,0,0,0.5)]"
                      : "border border-white/22 bg-white/[0.05] hover:bg-white hover:text-[#050203] text-white"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sleek Unified Bottom Bar: Custom Plan + 100% Free Consultation */}
        <div className="mt-6 kd-obsidian-card rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <span className="kd-icon-box h-11 w-11 rounded-2xl flex items-center justify-center shrink-0">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  Need a Custom Plan?
                </h3>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 font-semibold">
                  100% Free Consultation
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                Pick any individual service or compare all 3 monthly plans side
                by side.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/packages"
              className="rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Compare &amp; Custom Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-2.5 text-xs font-bold transition-colors"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Free Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
