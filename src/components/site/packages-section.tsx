"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Calendar,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  GROWTH_PACKAGES,
  FREE_CONSULTATION_HIGHLIGHT,
} from "@/data/packages";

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
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
              Simple Packages · Built for Remodeling Contractors &amp; Service Brands
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-white ${
                compactHeading
                  ? "text-3xl sm:text-4xl lg:text-[44px]"
                  : "text-3xl sm:text-4xl lg:text-[50px]"
              }`}
            >
              Start with a $1,000 Pilot. Scale into a 1-Year Brand Partnership
              <span className="text-[#D61B44]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl">
              Whether you already have a website or you&apos;re launching from
              scratch, start small so you can see our quality and real lead flow
              first — then let us run your entire brand&apos;s marketing for the
              year.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] hover:border-white/35 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Calendar className="h-3.5 w-3.5 text-[#FF5C7F]" />
              Book Free Consultation
            </Link>
          </div>
        </div>

        {/* 3-Step Pilot-to-Partner Trust Strip */}
        <div className="kd-obsidian-card rounded-2xl p-4 sm:p-5 mb-8 sm:mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              {
                step: "01",
                title: "100% Free Consultation",
                desc: "We review your remodeling market, search visibility, and goals at zero cost.",
              },
              {
                step: "02",
                title: "Start with the Pilot ($1,000+)",
                desc: "Experience our execution, speed, and lead quality firsthand before committing long-term.",
              },
              {
                step: "03",
                title: "1-Year Full Brand Partnership",
                desc: "Once you love the results, we take complete ownership of your brand's marketing all year.",
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className={`${idx > 0 ? "pt-4 md:pt-0 md:pl-6" : ""} flex items-start gap-3.5`}
              >
                <span className="font-mono text-xs font-bold text-[#FF5C7F] bg-[#D61B44]/15 border border-[#D61B44]/35 rounded-lg px-2 py-1 shrink-0">
                  {item.step}
                </span>
                <div>
                  <p className="font-display font-bold text-sm text-white">
                    {item.title}
                  </p>
                  <p className="text-xs text-white/60 leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Core Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {GROWTH_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative ${
                pkg.featured
                  ? "border-white/30 shadow-[0_24px_72px_rgba(176,22,58,0.24)]"
                  : ""
              }`}
            >
              {/* Subtle top highlight strip for Featured package */}
              {pkg.featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF4D73] to-transparent"
                />
              )}

              <div className="space-y-6">
                {/* Audience / Tier Label */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] font-semibold border ${
                      pkg.featured
                        ? "border-[#FF5C7F]/50 bg-[#D61B44]/20 text-[#FFD0DA]"
                        : "border-white/15 bg-white/[0.05] text-white/75"
                    }`}
                  >
                    {pkg.featured && (
                      <Sparkles className="h-3 w-3 text-[#FF5C7F]" />
                    )}
                    {pkg.badge}
                  </span>
                </div>

                {/* Package Title + Price */}
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-[26px] text-white tracking-tight">
                    {pkg.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed mt-2">
                    {pkg.tagline}
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/10 flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                      Starting
                    </span>
                    <span className="font-display font-extrabold text-4xl sm:text-[42px] text-white tracking-tight tabular-nums">
                      {pkg.startingPrice}
                    </span>
                  </div>
                  <p className="text-xs text-[#FF8CA4] font-medium mt-1">
                    {pkg.priceSublabel}
                  </p>
                </div>

                {/* Included Features */}
                <ul className="space-y-3 pt-1">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-white/80 leading-snug"
                    >
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-[#D61B44]/20 border border-[#FF5C7F]/45 flex items-center justify-center text-[#FF5C7F]">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Pilot Note + CTA */}
              <div className="mt-8 pt-5 border-t border-white/10 space-y-4">
                <p className="text-[11.5px] text-white/55 leading-relaxed">
                  {pkg.commitmentNote}
                </p>

                <button
                  type="button"
                  onClick={() => openModalWithService(pkg.contactOptionValue)}
                  className={`w-full group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    pkg.featured
                      ? "bg-white hover:bg-white/92 text-[#050203] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                      : "border border-white/22 bg-white/[0.06] hover:bg-white hover:text-[#050203] text-white"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Custom Plan + 100% Free Consultation Wide Card */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Custom Plan Card */}
          <div className="lg:col-span-7 kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="kd-icon-box h-10 w-10 rounded-xl flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5C7F]">
                    Flexible Option
                  </p>
                  <h3 className="font-display font-bold text-xl text-white">
                    Custom Plan — Pick Only What You Need
                  </h3>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Prefer a single service instead of a full bundle? Build your own
                custom plan with any combination of{" "}
                <strong className="text-white">SEO</strong>,{" "}
                <strong className="text-white">Website Design &amp; Maintenance</strong>,{" "}
                <strong className="text-white">Social Media Management</strong>,
                or{" "}
                <strong className="text-white">Google &amp; Social Media Ads</strong>.
                Available for home remodeling contractors and all other service
                industries.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {["SEO Only", "Website Care", "Social Media", "Paid Ads"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/75"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  openModalWithService("Custom Plan — Pick Individual Services")
                }
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-white/90 text-[#050203] px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                Build Custom Plan
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 100% Free Consultation Card */}
          <div className="lg:col-span-5 kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-5 border-white/22">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300 font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                {FREE_CONSULTATION_HIGHLIGHT.badge}
              </span>
              <h3 className="font-display font-bold text-xl text-white leading-snug">
                {FREE_CONSULTATION_HIGHLIGHT.headline}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                {FREE_CONSULTATION_HIGHLIGHT.description}
              </p>
            </div>

            <div className="space-y-4">
              <ul className="space-y-1.5">
                {FREE_CONSULTATION_HIGHLIGHT.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-xs text-white/80"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/contact"
                  className="kd-cta-glow flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-white"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book Free 30-Min Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
