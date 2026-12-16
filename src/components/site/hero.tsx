"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, LayoutGrid, Play, Zap } from "lucide-react";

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
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-8 sm:pb-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column — Editorial Headline, CTAs & 3 Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Eyebrow Pill + Tagline */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EB0F38]" />
                Growth Agency
              </span>
              <span className="hidden sm:inline-block h-px w-8 bg-white/20" />
              <span className="text-xs text-white/55 font-medium">
                Building Contractor Brands That Win
              </span>
            </div>

            {/* 3-Line Bold Display Headline */}
            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-[42px] sm:text-6xl lg:text-[66px] text-white">
              Websites &amp; SEO
              <br />
              That Grow
              <br />
              <span className="text-[#FF2E55]">Your Business.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-white/70 leading-relaxed max-w-lg">
              We design and scale high-converting websites, local SEO, social
              media &amp; paid ads that help home remodeling contractors win
              consistent jobs.
            </p>

            {/* Primary + Secondary CTA Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  openModalWithService("Free 30-Min Strategy Consultation")
                }
                className="kd-cta-glow group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/packages"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-white/85 hover:text-white transition-colors"
              >
                <span className="h-10 w-10 rounded-full border border-white/20 bg-white/[0.06] group-hover:bg-white group-hover:text-[#050203] flex items-center justify-center transition-colors shadow-[0_6px_18px_rgba(0,0,0,0.4)]">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                <span>View Packages</span>
              </Link>
            </div>

            {/* 3-Metric Proof Row */}
            <div className="pt-5 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8 max-w-md">
              <div>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                  30<span className="text-[#FF2E55]">+</span>
                </p>
                <p className="text-[11px] sm:text-xs text-white/55 mt-1">
                  Remodeling Campaigns
                </p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                  $1,000
                </p>
                <p className="text-[11px] sm:text-xs text-white/55 mt-1">
                  Monthly Pilot Start
                </p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                  100<span className="text-[#FF2E55]">%</span>
                </p>
                <p className="text-[11px] sm:text-xs text-white/55 mt-1">
                  Free Consultation
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Glowing Circle + Interactive Laptop Showcase + Floating Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-6 relative py-6"
          >
            {/* Large Deep Crimson Circle Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-0 h-[360px] w-[360px] rounded-full bg-gradient-to-br from-[#EB0F38]/55 via-[#7d051c]/70 to-[#060103] blur-[1px] shadow-[0_0_90px_rgba(235,15,56,0.28)]"
            />

            {/* Curved Doodle Arrow SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 90"
              fill="none"
              className="pointer-events-none absolute left-8 top-16 w-14 h-16 text-white/45 z-20"
            >
              <path
                d="M 55 10 C 30 14, 18 32, 34 42 C 44 48, 52 38, 42 32 C 30 26, 20 46, 36 74"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M 28 69 L 36 75 L 40 65"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Sleek Laptop / Browser Mockup */}
            <div className="relative z-10 ml-10 mr-2 mt-8">
              {/* Screen Frame */}
              <div className="rounded-t-2xl border-2 border-white/20 bg-[#070204] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-white/80">
                    KATELLA
                  </span>
                  <div className="flex items-center gap-3 text-[9px] text-white/45">
                    <span>Home</span>
                    <span>Services</span>
                    <span>Packages</span>
                    <span>Contact</span>
                  </div>
                </div>

                {/* Inside Laptop Screen Preview */}
                <div className="grid grid-cols-12 gap-3 p-4 sm:p-5 items-center bg-gradient-to-br from-[#0e0306] to-[#040102] rounded-b-lg">
                  <div className="col-span-6 space-y-2.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#FF5C7F]">
                      Contractor Growth
                    </p>
                    <h2 className="font-display font-bold text-xl leading-[1.1] text-white">
                      Digital Solutions for Modern Remodelers
                    </h2>
                    <p className="text-[10px] text-white/60 leading-relaxed">
                      We build, rank and scale contractor brands that win
                      high-ticket projects.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        openModalWithService("Free 30-Min Strategy Consultation")
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EB0F38] px-3.5 py-1.5 text-[10px] font-bold text-white cursor-pointer"
                    >
                      Get Started
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="col-span-6">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/15">
                      <img
                        src="/images/hero-remodeling-bg.jpg"
                        alt="Remodeling contractor digital showcase"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop Base Lip */}
              <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-white/25 to-white/5 border-t border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.8)]" />
            </div>

            {/* Floating Top-Right Card: Modern Design + Mini Bar Chart */}
            <div className="absolute right-0 top-4 z-20 rounded-2xl border border-white/20 bg-[#0b0306]/90 backdrop-blur-xl px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.65)] flex items-center gap-3.5">
              <span className="h-9 w-9 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-[#FF2E55]">
                <LayoutGrid className="h-4 w-4" />
              </span>
              <div className="pr-1">
                <p className="text-xs font-bold text-white leading-tight">
                  Modern
                </p>
                <p className="text-[11px] text-white/60">Design &amp; SEO</p>
              </div>
              <div className="flex items-end gap-1 h-7 pt-1">
                <span className="w-1.5 h-3 rounded-sm bg-white/30" />
                <span className="w-1.5 h-4 rounded-sm bg-white/55" />
                <span className="w-1.5 h-6 rounded-sm bg-[#EB0F38]" />
                <span className="w-1.5 h-7 rounded-sm bg-[#FF2E55]" />
              </div>
            </div>

            {/* Floating Bottom-Left Card: Better Performance + Sparkline */}
            <div className="absolute left-0 bottom-8 z-20 rounded-2xl border border-white/20 bg-[#0b0306]/92 backdrop-blur-xl p-4 w-48 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="h-7 w-7 rounded-full bg-[#EB0F38]/20 border border-[#FF2E55]/45 text-[#FF2E55] flex items-center justify-center">
                  <Zap className="h-3.5 w-3.5 fill-current" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">
                    Better
                  </p>
                  <p className="text-[11px] text-white/60 leading-tight">
                    Performance
                  </p>
                </div>
              </div>
              <svg viewBox="0 0 140 36" fill="none" className="w-full h-7">
                <path
                  d="M 4 28 Q 28 10, 56 22 T 106 20 T 136 6"
                  stroke="#FF2E55"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Inline Moving Trusted By Growing Brands Marquee */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/10">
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
      </div>
    </section>
  );
}
