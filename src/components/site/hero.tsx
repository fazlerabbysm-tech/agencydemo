"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";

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
      className="relative pt-28 sm:pt-32 lg:pt-40 pb-14 sm:pb-18 lg:pb-22"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column — minimal & punchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
              Home Remodeling &amp; Service Growth Partner
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-6xl xl:text-[70px] text-white text-balance">
              More remodeling jobs.
              <br />
              Zero guesswork<span className="text-[#D61B44]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-lg">
              Simple monthly packages starting with a{" "}
              <strong className="text-white font-semibold">
                $1,000/mo Pilot
              </strong>{" "}
              and a{" "}
              <strong className="text-white font-semibold">
                100% Free Consultation
              </strong>
              .
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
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
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-[#060204]/70 hover:bg-white/[0.08] hover:border-white/40 text-white px-6 py-3.5 text-sm font-medium tracking-tight transition-all duration-200"
              >
                View Packages
              </Link>
            </div>

            {/* Compact rating bar */}
            <div className="pt-2 flex items-center gap-3 text-xs sm:text-sm text-white/65">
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
              <span className="font-semibold text-white">4.9</span>
              <span className="text-white/50">
                · Remodeling contractors &amp; service brands
              </span>
            </div>
          </motion.div>

          {/* Right visual obsidian showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="kd-obsidian-card rounded-3xl overflow-hidden shadow-[0_28px_84px_rgba(0,0,0,0.68)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/home-hero-agency.webp"
                  alt="Katella Digital marketing partner for home remodeling contractors"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040102] via-[#040102]/20 to-transparent" />
              </div>

              <div className="p-5 sm:p-6 bg-[#040102]/95 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-white text-base">
                      Monthly Growth Packages
                    </p>
                    <p className="text-xs text-white/50 mt-0.5">
                      SEO · Website · Social Media · Paid Ads
                    </p>
                  </div>
                  <Link
                    href="/packages"
                    aria-label="View packages"
                    className="h-9 w-9 shrink-0 rounded-full bg-white text-[#050203] hover:bg-[#D61B44] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Launch", val: "$1,250/mo" },
                    { label: "Growth Pilot", val: "$1,000/mo" },
                    { label: "Scale + Ads", val: "$2,500/mo" },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href="/packages"
                      className="rounded-xl border border-white/10 hover:border-white/25 bg-white/[0.03] px-3 py-2.5 transition-colors"
                    >
                      <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-white/45 truncate">
                        {item.label}
                      </p>
                      <p className="font-display font-bold text-xs sm:text-sm text-white mt-0.5 whitespace-nowrap">
                        {item.val}
                      </p>
                    </Link>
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
