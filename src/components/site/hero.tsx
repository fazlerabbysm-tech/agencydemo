"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";

export default function Hero() {
  const openFreeConsult = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", {
        detail: { service: "Free 30-Min Strategy Consultation" },
      })
    );
  };

  return (
    <section
      id="home"
      data-shape="growth-arrow"
      data-ax="0.74"
      data-ay="0.48"
      className="relative pt-28 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
              Built for Home Remodeling Contractors &amp; Service Brands
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-6xl xl:text-[68px] text-white text-balance">
              Predictable remodeling leads, handled end to end
              <span className="text-[#D61B44]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/72 leading-relaxed max-w-xl">
              We partner with home remodeling contractors — and ambitious
              service businesses — to run your{" "}
              <strong className="text-white font-semibold">
                SEO, Website, Social Media &amp; Paid Ads
              </strong>{" "}
              under one simple package. Start with a{" "}
              <strong className="text-white font-semibold">$1,000 Pilot</strong>{" "}
              to see our results first, plus a{" "}
              <strong className="text-white font-semibold">
                100% Free Consultation
              </strong>
              .
            </p>

            {/* Primary + Secondary CTAs (pure white pill matching reference aesthetic) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={openFreeConsult}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-white/92 text-[#050203] px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-200 cursor-pointer shadow-[0_12px_36px_rgba(0,0,0,0.48)]"
              >
                Book Free Consultation
                <span className="h-6 w-6 rounded-full bg-[#050203] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <Link
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-[#060204]/70 hover:bg-white/[0.08] hover:border-white/40 text-white px-6 py-3.5 text-sm font-medium tracking-tight transition-all duration-200"
              >
                View Packages (From $1,000)
              </Link>
            </div>

            {/* Trust strip */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-0.5 text-[#FF5C7F]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <strong className="text-white ml-1">4.9</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Free 30-min consultation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                $1,000 Pilot → 1-Year Brand Partner
              </span>
            </div>
          </motion.div>

          {/* Right Movera-inspired velvet obsidian showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="kd-obsidian-card rounded-3xl overflow-hidden shadow-[0_28px_84px_rgba(0,0,0,0.68)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/home-hero-agency.webp"
                  alt="Katella Digital growth strategists helping home remodeling contractors win leads"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040102] via-[#040102]/25 to-transparent" />
                <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-[#050203]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                  Remodeling &amp; Service Growth
                </div>
              </div>

              <div className="p-6 space-y-5 bg-[#040102]/95 border-t border-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display font-bold text-white text-base sm:text-lg">
                      Katella Digital Growth System
                    </p>
                    <p className="text-xs text-white/55 mt-1 leading-relaxed">
                      4 focused services packaged cleanly — whether you already
                      have a website or are starting from scratch.
                    </p>
                  </div>
                  <Link
                    href="#packages"
                    aria-label="Explore growth packages"
                    className="h-10 w-10 shrink-0 rounded-full bg-white text-[#050203] hover:bg-[#D61B44] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {[
                    { label: "Growth Pilot", val: "From $1,000" },
                    { label: "Scale + Paid Ads", val: "From $1,600" },
                    { label: "New Website Launch", val: "From $1,250" },
                    { label: "Consultation", val: "100% Free" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/45">
                        {item.label}
                      </p>
                      <p className="font-display font-bold text-sm text-white mt-0.5">
                        {item.val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
