"use client";

import Link from "next/link";
import { ArrowUpRight, Droplets, Hammer, Home, LayoutGrid, Wind, Zap } from "lucide-react";
import HeroProfessionalsCarousel from "@/components/site/hero-professionals-carousel";

const MOBILE_TRADES = [
  { label: "Roofing", image: "/images/professionals/roofer.webp", icon: Home },
  { label: "Electrical", image: "/images/professionals/electrician.webp", icon: Zap },
  { label: "Plumbing", image: "/images/professionals/plumber.webp", icon: Droplets },
  { label: "HVAC", image: "/images/professionals/hvac.webp", icon: Wind },
  { label: "Remodeling", image: "/images/professionals/remodeler.webp", icon: Hammer },
];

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column — Editorial Headline, CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* 3-Line Bold Display Headline */}
            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-[40px] sm:text-6xl lg:text-[66px] text-white">
              Websites &amp; SEO
              <br />
              That Grow
              <br />
              <span className="text-[#FF2E55]">Your Business.</span>
            </h1>

            <p className="sm:hidden text-sm text-white/75 leading-snug">
              Built for Roofers, Plumbers, HVAC, Electricians &amp; Remodelers.
            </p>
            <p className="hidden sm:block text-base lg:text-[17px] text-white/70 leading-relaxed max-w-lg">
              We design and scale high-converting websites, local SEO, social
              media &amp; paid ads that help home remodeling contractors win
              consistent jobs.
            </p>

            {/* Primary + Secondary CTA Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  openModalWithService("Free 30-Min Strategy Consultation")
                }
                className="kd-cta-glow group inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-bold text-white cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/packages"
                className="group relative inline-flex items-center gap-2 rounded-full border border-[#FF5C7F]/45 bg-gradient-to-r from-[#2c0511]/85 via-[#49091c]/75 to-[#1f040c]/85 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(180,12,44,0.24),inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-[#FF5C7F]/80 hover:from-[#3d0717]/95 hover:via-[#640b25]/90 hover:to-[#2a0510]/95 hover:shadow-[0_14px_34px_rgba(235,15,56,0.38),inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <LayoutGrid className="h-4 w-4 text-[#FF5C7F] group-hover:text-white transition-colors" />
                <span>View Packages</span>
                <ArrowUpRight className="h-4 w-4 text-white/65 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>
          </div>

          {/* Mobile-Only Visual Target Industry Strip (< lg) */}
          <div className="lg:hidden -mx-5 px-5 pt-1">
            <div className="flex items-center justify-between mb-2.5">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                <span className="h-[2px] w-4 bg-[#EB0F38] inline-block" />
                Industries We Grow
              </p>
              <Link
                href="/industries"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5C7F] font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {MOBILE_TRADES.map((trade) => {
                const Icon = trade.icon;
                return (
                  <Link
                    key={trade.label}
                    href="/industries"
                    className="group relative shrink-0 w-[112px] aspect-[3/4] snap-start rounded-2xl overflow-hidden border border-white/15 bg-[#0a0205] shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
                  >
                    <img
                      src={trade.image}
                      alt={`${trade.label} contractors`}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050002]/95 via-[#050002]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 flex items-center gap-1.5">
                      <span className="h-5 w-5 rounded-md bg-[#E81C49]/90 text-white flex items-center justify-center shrink-0">
                        <Icon className="h-3 w-3" />
                      </span>
                      <span className="font-display font-bold text-xs text-white truncate">
                        {trade.label}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column — Interactive 3D Rotating Trade Professionals Carousel (Desktop) */}
          <div className="hidden lg:block lg:col-span-6">
            <HeroProfessionalsCarousel />
          </div>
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
