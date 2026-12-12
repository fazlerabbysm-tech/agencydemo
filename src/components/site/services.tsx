"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/packages";

const CARD_TITLES: Record<string, [string, string]> = {
  seo: ["SEO &", "Local Search"],
  "website-maintenance": ["Website &", "Maintenance"],
  "social-media-management": ["Social Media", "Management"],
  "paid-ads": ["Google &", "Social Ads"],
};

export default function Services() {
  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Mockup Section Header */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/65 mb-2">
              <span className="h-[2px] w-5 bg-[#D61B44] inline-block" />
              What we do
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-2xl sm:text-4xl text-white">
              Our Core Services
            </h2>
          </div>

          <Link
            href="/services"
            className="text-xs font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            All Details →
          </Link>
        </div>

        {/* 2x2 Full-Bleed Visual Image Card Grid (even 2-col on mobile like mockup!) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {CORE_SERVICES.map((svc, idx) => {
            const [line1, line2] = CARD_TITLES[svc.slug] || [svc.shortTitle, ""];
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={svc.path}
                  className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden border border-white/14 hover:border-[#FF5C7F]/55 bg-[#070204] aspect-[16/11] sm:aspect-[16/9] shadow-[0_14px_40px_rgba(0,0,0,0.48)] transition-all duration-300"
                >
                  <img
                    src={svc.heroImage}
                    alt={`${svc.name} — Katella Digital`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Smooth Velvet Dark-Crimson Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/92 via-[#1c0309]/35 to-transparent" />

                  {/* Bottom Title + Crimson Circle Arrow */}
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-6 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-[15px] sm:text-xl lg:text-2xl leading-[1.12] text-white tracking-tight">
                        <span className="block">{line1}</span>
                        {line2 && <span className="block">{line2}</span>}
                      </h3>
                      <p className="hidden sm:block text-xs text-white/65 mt-1.5 line-clamp-1">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <span className="h-7 w-7 sm:h-9 sm:w-9 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_4px_14px_rgba(214,27,68,0.45)]">
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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
