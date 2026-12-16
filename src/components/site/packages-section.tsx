"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { GROWTH_PACKAGES } from "@/data/packages";
import { siteConfig } from "@/lib/site-config";

interface PackagesSectionProps {
  compactHeading?: boolean;
}

export default function PackagesSection({
  compactHeading = false,
}: PackagesSectionProps) {
  const openModal = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="packages"
      className="relative py-24 sm:py-32 border-b border-[#F7F3F4]/10 bg-[#060204]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${
            compactHeading ? "pb-10" : "pb-14"
          }`}
        >
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
              02 / Monthly Plans
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[56px] tracking-[-0.035em] leading-[1.03] text-[#F7F3F4]">
              Simple Pricing.{" "}
              <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
                Zero Guesswork.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-sm text-[#A99DA0] max-w-sm md:text-right leading-relaxed">
              Every plan includes transparent 1-month &amp; 3-month reporting
              and a 100% free strategy consultation first.
            </p>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F3F4] hover:text-[#FF5C7F] transition-colors"
            >
              <span>Full Feature Comparison</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Unified Architectural 3-Column Triptych */}
        <div className="border border-[#F7F3F4]/12 bg-[#0A0507]">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#F7F3F4]/10">
            {GROWTH_PACKAGES.map((pkg, idx) => {
              const isFeatured = Boolean(pkg.featured);
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.32, delay: idx * 0.04 }}
                  className={`relative p-8 sm:p-10 flex flex-col justify-between gap-9 ${
                    isFeatured ? "bg-[#12070B]" : "bg-[#0A0507]"
                  }`}
                >
                  {/* Crisp Top Crimson Accent Rule for Featured Pilot */}
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[#E81C49]"
                    />
                  )}

                  <div className="space-y-7">
                    {/* Plan Index & Audience */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6D6064]">
                        {pkg.planNo} · {pkg.audienceTag}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border ${
                          isFeatured
                            ? "border-[#E81C49]/50 text-[#FF5C7F] bg-[#D61B44]/10"
                            : "border-[#F7F3F4]/12 text-[#A99DA0]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    {/* Name & Price */}
                    <div className="pb-7 border-b border-[#F7F3F4]/10">
                      <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.03em] text-[#F7F3F4]">
                        {pkg.name}
                      </h3>
                      <div className="flex items-baseline gap-2 mt-4">
                        <span className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.04em] text-white">
                          {pkg.startingPrice}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A99DA0]">
                          {pkg.priceUnit}
                        </span>
                      </div>
                      <p className="text-sm text-[#A99DA0] leading-relaxed mt-3">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Minimal Scannable Deliverables */}
                    <ul className="space-y-3.5">
                      {pkg.visualItems.map((item) => (
                        <li
                          key={item.title}
                          className="flex items-start gap-3 text-sm"
                        >
                          <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#E81C49]" />
                          <div>
                            <p className="text-[#F7F3F4] font-medium leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#6D6064] mt-0.5">
                              {item.meta}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Plan CTA */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openModal(pkg.contactOptionValue)}
                      className={`group w-full inline-flex items-center justify-between px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        isFeatured
                          ? "bg-[#D61B44] hover:bg-[#E81C49] text-white"
                          : "border border-[#F7F3F4]/18 hover:border-[#F7F3F4]/50 hover:bg-[#F7F3F4]/[0.04] text-[#F7F3F4]"
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <p className="font-mono text-[10px] text-[#6D6064] leading-relaxed">
                      {pkg.commitmentNote}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Attached Custom Plan & Free Consultation Strip */}
          <div className="border-t border-[#F7F3F4]/12 bg-[#0D0608] px-8 sm:px-10 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5C7F]">
                04 · Custom Plan &amp; Free Audit
              </p>
              <p className="text-sm sm:text-base text-[#F7F3F4] font-medium">
                Only need SEO, a website rebuild, or Google Ads? Build a custom
                plan — or book a 100% free 30-min call first.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openModal("Custom Plan — Individual Services")}
                className="inline-flex items-center gap-2 border border-[#F7F3F4]/20 hover:border-[#F7F3F4]/50 text-[#F7F3F4] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <span>Build Custom Plan</span>
              </button>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F7F3F4] hover:bg-white text-[#040102] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Free 30-Min Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
