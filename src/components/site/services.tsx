"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/packages";

const CARD_TITLES: Record<string, [string, string]> = {
  seo: ["Local &", "Organic SEO"],
  "website-maintenance": ["Web", "Development"],
  "social-media-management": ["Social Media", "Management"],
  "paid-ads": ["PPC &", "Paid Ads"],
};

export default function Services() {
  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-9 sm:mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Built for roofers, plumbers, electricians &amp; HVAC
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-[50px] text-white">
              4 Core Contractor Services
            </h2>
          </div>

          <Link
            href="/services"
            className="text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            All Details →
          </Link>
        </div>

        {/* Larger, Grand 2x2 Full-Bleed Visual Image Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
          {CORE_SERVICES.map((svc, idx) => {
            const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={svc.path}
                  className="group relative block rounded-3xl overflow-hidden border border-white/16 hover:border-[#FF5C7F]/60 bg-[#070204] aspect-[16/10] sm:aspect-[16/9.5] shadow-[0_18px_50px_rgba(0,0,0,0.52)] transition-all duration-300"
                >
                  <img
                    src={svc.heroImage}
                    alt={`${svc.name} — Katella Digital`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Smooth Velvet Dark-Crimson Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/94 via-[#1c0309]/40 to-transparent" />

                  {/* Bottom Bold Title + Larger Crimson Circle Arrow */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[32px] leading-[1.1] text-white tracking-tight">
                        <span className="block">{line1}</span>
                        {line2 && <span className="block">{line2}</span>}
                      </h3>
                      <p className="text-sm sm:text-base text-white/70 mt-2 line-clamp-1">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <span className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_6px_18px_rgba(214,27,68,0.45)]">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
