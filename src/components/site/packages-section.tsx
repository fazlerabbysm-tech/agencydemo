"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Globe,
  Megaphone,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  GROWTH_PACKAGES,
  type PackageFeatureRow,
} from "@/data/packages";

const ROW_ICONS: Record<PackageFeatureRow["icon"], typeof Globe> = {
  globe: Globe,
  search: Search,
  wrench: Wrench,
  share: Share2,
  megaphone: Megaphone,
  shield: ShieldCheck,
  calendar: Calendar,
};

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
              Simple Pricing · Pilot to 1-Year Brand Partner
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-white ${
                compactHeading
                  ? "text-3xl sm:text-4xl lg:text-[42px]"
                  : "text-3xl sm:text-4xl lg:text-[48px]"
              }`}
            >
              Three clear packages<span className="text-[#D61B44]">.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/18 bg-white/[0.04] hover:bg-white/[0.1] px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            100% Free Consultation Included
          </Link>
        </div>

        {/* 3 Visual Package Cards: 1. Launch ($1,250) -> 2. Growth ($1,000 Pilot) -> 3. Scale ($2,500) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {GROWTH_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col justify-between relative ${
                pkg.featured
                  ? "border-white/30 shadow-[0_24px_76px_rgba(176,22,58,0.28)]"
                  : ""
              }`}
            >
              {/* Top Movera-Style Velvet Zone: Badge + Title + Sculptural Price */}
              <div>
                <div
                  className={`p-7 pb-6 border-b border-white/10 ${
                    pkg.featured
                      ? "bg-gradient-to-br from-[#6b0c22]/55 via-[#24040c]/75 to-[#060204]/95"
                      : "bg-gradient-to-br from-white/[0.04] via-[#0c0306]/70 to-[#050203]/95"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] font-semibold border ${
                        pkg.featured
                          ? "border-[#FF5C7F]/50 bg-[#D61B44]/25 text-[#FFD5DF]"
                          : "border-white/14 bg-white/[0.05] text-white/75"
                      }`}
                    >
                      {pkg.featured && (
                        <Sparkles className="h-3 w-3 text-[#FF5C7F]" />
                      )}
                      {pkg.badge}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2.5">
                    <span className="font-display font-extrabold text-4xl sm:text-[44px] text-white tracking-tight tabular-nums leading-none">
                      {pkg.startingPrice}
                    </span>
                    <span className="text-xs font-medium text-[#FF8CA4]">
                      {pkg.priceSublabel}
                    </span>
                  </div>
                </div>

                {/* Middle Clean Visual Feature Grid (4 Structured Icon Rows — Zero Messy Bullets) */}
                <div className="p-6 sm:p-7 space-y-2.5">
                  {pkg.visualItems.map((item) => {
                    const Icon = ROW_ICONS[item.icon];
                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3"
                      >
                        <span className="h-8 w-8 shrink-0 rounded-xl bg-[#D61B44]/16 border border-[#FF5C7F]/28 flex items-center justify-center text-[#FF6B8A]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-white leading-tight truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-white/50 leading-tight mt-0.5 truncate">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Clean CTA */}
              <div className="px-6 sm:px-7 pb-7 pt-1 space-y-3">
                <button
                  type="button"
                  onClick={() => openModalWithService(pkg.contactOptionValue)}
                  className={`w-full group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    pkg.featured
                      ? "bg-white hover:bg-white/92 text-[#050203] shadow-[0_10px_28px_rgba(0,0,0,0.5)]"
                      : "border border-white/20 bg-white/[0.05] hover:bg-white hover:text-[#050203] text-white"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="text-center text-[11px] text-white/45">
                  {pkg.commitmentNote}
                </p>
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
                  Free Consultation
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                Pick any single service — SEO, Website, Social Media, or Paid Ads. Built for remodelers &amp; all service brands.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                openModalWithService("Custom Plan — Pick Individual Services")
              }
              className="rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Custom Plan
            </button>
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
