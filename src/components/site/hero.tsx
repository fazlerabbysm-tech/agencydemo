"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import HeroIndustryOrbit from "@/components/site/hero-industry-orbit";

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
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side — Crisp Editorial Copy & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-7"
          >
            <p className="inline-flex items-center gap-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/80">
              <span className="h-[2px] w-7 bg-[#D61B44] inline-block" />
              Home Remodeling &amp; Service Growth Partner
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.01] text-[42px] sm:text-6xl lg:text-[72px] text-white">
              More Remodeling Jobs.
              <br />
              <span className="text-[#E81C49]">One</span> Growth Partner.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-xl">
              We build trusted local brands for home remodeling &amp; trade
              businesses — backed by experienced leadership across{" "}
              <strong className="text-white font-semibold">
                30+ remodeling growth campaigns
              </strong>
              .
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  openModalWithService("Free 30-Min Strategy Consultation")
                }
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white px-7 py-4 text-sm sm:text-base font-semibold tracking-tight transition-all duration-200 cursor-pointer shadow-[0_12px_32px_rgba(214,27,68,0.45)]"
              >
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Book Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#060204]/70 hover:bg-white/[0.08] hover:border-white/45 text-white px-6 py-4 text-sm sm:text-base font-medium tracking-tight transition-all duration-200"
              >
                <span>Compare Packages</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Side — Interactive Mouse-Reactive Orbit (Desktop Only) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-6"
          >
            <HeroIndustryOrbit />
          </motion.div>
        </div>

        {/* Inline Moving Trusted By Growing Brands Marquee */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10">
          <p className="text-center font-mono text-xs uppercase tracking-[0.26em] text-white/50 mb-5">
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
                    className="ml-7 sm:ml-10 h-1.5 w-1.5 rounded-full bg-[#D61B44]/75"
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
