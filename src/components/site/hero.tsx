"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Hammer, Sparkles } from "lucide-react";

const trustedBrands = [
  "AURORA",
  "ECHO MOTORS",
  "APEX SOLAR",
  "VELA",
  "MAISON NOIR",
];

export default function Hero() {
  const openModalWithService = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] sm:min-h-[94vh] flex flex-col justify-end overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-10"
    >
      {/* Full-Bleed Target Industry Background Image */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <img
          src="/images/hero-remodeling-bg.jpg"
          alt="Luxury modern home remodeling project"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Deep Obsidian & Vivid Red Atmospheric Grading Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020001] via-[#020001]/45 to-[#020001]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020001]/85 via-[#020001]/25 to-[#020001]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_80%_22%,rgba(235,15,56,0.22),transparent_70%)]" />
      </div>

      {/* Subtle Oversized Editorial Watermark Behind Subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[20%] z-[1] text-center select-none overflow-hidden"
      >
        <p className="font-display font-extrabold tracking-[-0.04em] leading-none whitespace-nowrap text-[14vw] sm:text-[13vw] text-white/[0.06]">
          KATELLA
        </p>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 mt-auto pt-24 sm:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Bottom Left — Editorial Headline & Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/80">
              <span className="h-[2px] w-6 bg-[#EB0F38] inline-block" />
              Home Remodeling Growth Partner
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-white">
              More Remodeling Jobs.
              <br />
              <span className="text-[#FF2E55]">One</span> Growth Partner.
            </h1>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">
              Websites, SEO, Social Media &amp; Ads for roofers, plumbers, HVAC
              &amp; remodeling contractors — backed by{" "}
              <strong className="text-white font-semibold">
                30+ remodeling campaigns
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openModalWithService("Free 30-Min Strategy Consultation")
                }
                className="kd-cta-glow group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-bold text-white cursor-pointer"
              >
                <span>Book Free Call</span>
                <span className="h-7 w-7 rounded-full bg-white text-[#EB0F38] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </button>

              <Link
                href="/packages"
                className="inline-flex items-center justify-center rounded-full bg-white hover:bg-white/92 text-[#050203] px-6 py-3.5 text-sm font-bold tracking-tight transition-all duration-200 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
              >
                View Packages
              </Link>
            </div>
          </motion.div>

          {/* Bottom Right — 3 Frosted Glass Industry & Proof Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch"
          >
            {/* Card 1: Built for Trades */}
            <Link
              href="/industries/roofing"
              className="group relative rounded-2xl border border-white/18 bg-[#050102]/55 backdrop-blur-xl p-5 flex flex-col justify-between gap-4 hover:border-[#FF2E55]/60 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="h-9 w-9 rounded-xl bg-[#EB0F38]/20 border border-[#FF2E55]/40 text-[#FF2E55] flex items-center justify-center">
                  <Hammer className="h-4 w-4" />
                </span>
                <span className="h-7 w-7 rounded-full border border-white/20 bg-white/[0.06] text-white/75 group-hover:bg-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4] mb-1">
                  Target Trades
                </p>
                <p className="font-display font-bold text-base text-white leading-snug">
                  Roofing, Plumbing, HVAC &amp; Remodelers
                </p>
              </div>
            </Link>

            {/* Card 2: Highlighted Pilot Card */}
            <Link
              href="/packages"
              className="group relative rounded-2xl border border-[#FF2E55]/45 bg-gradient-to-b from-[#2b030c]/85 to-[#070103]/90 backdrop-blur-xl p-5 flex flex-col justify-between gap-4 shadow-[0_18px_45px_rgba(235,15,56,0.22)] hover:border-[#FF2E55] transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="h-9 w-9 rounded-xl bg-[#EB0F38] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(235,15,56,0.5)]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="h-7 w-7 rounded-full border border-white/25 bg-white/10 text-white group-hover:bg-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div>
                <p className="font-display font-extrabold text-xl text-white leading-tight">
                  $1,000 Pilot
                </p>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  Test our growth engine with zero long-term lock-in.
                </p>
              </div>
            </Link>

            {/* Card 3: 30+ Stat Card */}
            <Link
              href="/services"
              className="group relative rounded-2xl border border-white/18 bg-[#050102]/55 backdrop-blur-xl p-5 flex flex-col justify-between gap-3 hover:border-[#FF2E55]/60 transition-all"
            >
              <div className="flex items-start justify-between">
                <span className="font-display font-extrabold text-4xl sm:text-[42px] tracking-tight text-white leading-none tabular-nums">
                  30<span className="text-[#FF2E55]">+</span>
                </span>
                <span className="h-7 w-7 rounded-full border border-white/20 bg-white/[0.06] text-white/75 group-hover:bg-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Remodeling SEO, web &amp; lead generation campaigns led.
              </p>
            </Link>
          </motion.div>
        </div>

        {/* Inline Moving Trusted By Growing Brands Marquee */}
        <div className="mt-10 sm:mt-12 pt-5 border-t border-white/12">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.26em] text-white/50 mb-4">
            Trusted by growing brands
          </p>
          <div className="relative overflow-hidden marquee-pause">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 kd-marquee-fade-left z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 kd-marquee-fade-right z-10" />

            <div className="flex w-max marquee-track-left-slow">
              {[
                ...trustedBrands,
                ...trustedBrands,
                ...trustedBrands,
                ...trustedBrands,
              ].map((brand, idx) => (
                <div
                  key={`${brand}-${idx}`}
                  className="flex items-center px-7 sm:px-10"
                >
                  <span className="font-display font-semibold text-sm sm:text-base tracking-[0.2em] text-white/65 hover:text-white transition-colors whitespace-nowrap">
                    {brand}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-7 sm:ml-10 h-1.5 w-1.5 rounded-full bg-[#EB0F38]/80"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
