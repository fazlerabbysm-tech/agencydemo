"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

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
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-8"
    >
      {/* Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:76px_76px]"
      />

      {/* Subtle Floating Geometric Grid Markers (o / x) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block font-mono text-xs text-white/25 select-none"
      >
        <span className="absolute left-[14%] top-[53%] h-2.5 w-2.5 rounded-full border border-white/30" />
        <span className="absolute left-[14.5%] top-[67%]">×</span>
        <span className="absolute left-[24%] top-[71%] h-2.5 w-2.5 rounded-full border border-white/30" />
        <span className="absolute left-[33.5%] top-[78%] h-2.5 w-2.5 rounded-full border border-white/30" />
        <span className="absolute left-[63%] top-[79%] h-2.5 w-2.5 rounded-full border border-white/30" />
        <span className="absolute left-[73.5%] top-[68%]">×</span>
        <span className="absolute right-[17%] top-[56%]">×</span>
        <span className="absolute right-[8%] top-[56%] h-2.5 w-2.5 rounded-full border border-white/30" />
      </div>

      {/* Main Center Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 my-auto pt-8 sm:pt-10 pb-8">
        <div className="relative flex flex-col items-center text-center">
          {/* Flowing Crimson Ribbon SVG Weaving Through Typography */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 520"
            fill="none"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[52%] w-[260px] sm:w-[340px] md:w-[380px] h-auto z-0 opacity-90"
          >
            <path
              d="M 105 40 C 175 110, 260 185, 225 255 C 195 315, 165 340, 210 410 C 235 450, 175 485, 130 505"
              stroke="url(#kdRibbonGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="kdRibbonGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF2E55" />
                <stop offset="55%" stopColor="#EB0F38" />
                <stop offset="100%" stopColor="#6b0417" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>

          {/* Tilted Red Accent Badge at Top of Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: -10, rotate: -18 }}
            animate={{ opacity: 1, y: 0, rotate: -12 }}
            transition={{ duration: 0.5 }}
            aria-hidden="true"
            className="mb-1 sm:-mb-2 -translate-x-16 sm:-translate-x-24 z-20 inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-md bg-gradient-to-br from-[#FF2E55] to-[#B80929] text-white font-display font-extrabold text-sm sm:text-base shadow-[0_8px_24px_rgba(235,15,56,0.55)]"
          >
            K
          </motion.div>

          {/* Giant Stacked 3-Line Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[13vw] sm:text-[10.5vw] md:text-[8.5vw] lg:text-[116px] text-white select-none"
          >
            {/* Line 1 + Circular Strategist Avatar */}
            <span className="relative inline-flex items-center justify-center">
              <span className="bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
                we grow
              </span>
              <span className="relative ml-2 sm:ml-4 inline-flex flex-col items-center">
                <span className="relative h-11 w-11 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-full p-[3px] border border-white/25 bg-[#050102]/70 shadow-[0_0_24px_rgba(235,15,56,0.35)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[1px] rounded-full border-2 border-transparent border-t-[#FF2E55] border-r-[#EB0F38]"
                  />
                  <img
                    src="/images/team-1.webp"
                    alt="Lead Strategist"
                    className="h-full w-full rounded-full object-cover"
                  />
                </span>
                <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/80 mt-1" />
              </span>
            </span>

            <br />

            {/* Line 2 */}
            <span className="bg-gradient-to-r from-white/40 via-white to-white bg-clip-text text-transparent">
              remodeling
            </span>

            <br />

            {/* Line 3 + Tilted Red Geometric Mark */}
            <span className="relative inline-block">
              <span className="bg-gradient-to-b from-white via-white/95 to-white/55 bg-clip-text text-transparent">
                brands
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 sm:-right-10 -bottom-2 sm:-bottom-3 rotate-12 font-display font-black text-[0.55em] bg-gradient-to-br from-[#FF2E55] via-[#EB0F38] to-[#9c0723] bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(235,15,56,0.5)]"
              >
                +
              </span>
            </span>
          </motion.h1>

          {/* Tagline Quote */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative z-10 mt-6 sm:mt-8 text-sm sm:text-lg text-white/80 font-medium tracking-tight max-w-xl"
          >
            &ldquo;websites, SEO, social media &amp; ads for home contractors&rdquo;
          </motion.p>

          {/* Asymmetric Glowing Red CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="relative z-10 mt-6 sm:mt-7"
          >
            <button
              type="button"
              onClick={() =>
                openModalWithService("Free 30-Min Strategy Consultation")
              }
              className="kd-cta-glow rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm px-8 sm:px-10 py-3.5 sm:py-4 text-sm font-bold text-white cursor-pointer tracking-wide"
            >
              Contact us
            </button>
          </motion.div>
        </div>

        {/* Bottom Corner Callouts (Left: Pilot News | Right: Hello! Strategist) */}
        <div className="mt-10 lg:mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          {/* Bottom Left: Pilot Callout */}
          <Link
            href="/packages"
            className="group inline-flex flex-col items-start max-w-[230px]"
          >
            <span className="font-mono text-xs font-semibold text-[#FF2E55] border-b border-[#FF2E55]/70 pb-0.5 mb-2">
              Pilot
            </span>
            <span className="text-sm sm:text-[15px] font-medium text-white/85 group-hover:text-white leading-snug transition-colors">
              Our $1,000/mo Growth Pilot for contractors is live.
            </span>
          </Link>

          {/* Bottom Right: Hello! Strategist Card */}
          <button
            type="button"
            onClick={() =>
              openModalWithService("Free 30-Min Strategy Consultation")
            }
            className="group relative self-end inline-flex items-center cursor-pointer"
            aria-label="Say hello and book a free consultation"
          >
            <span className="relative z-10 -mr-3 -mt-6 rounded-sm bg-[#EB0F38] px-3 py-1 text-xs font-bold text-white shadow-[0_8px_20px_rgba(235,15,56,0.5)] transition-transform group-hover:-translate-y-0.5">
              Hello!
            </span>
            <div className="h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-lg border border-white/20 bg-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-transform group-hover:scale-105">
              <img
                src="/images/team-2.webp"
                alt="Katella Digital Strategist"
                className="h-full w-full object-cover"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Trusted By Growing Brands Marquee */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12 pt-5 border-t border-white/10">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.26em] text-white/45 mb-4">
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
    </section>
  );
}
