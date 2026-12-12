"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, TrendingUp } from "lucide-react";

const trustedBrands = [
  "AURORA",
  "ECHO MOTORS",
  "APEX SOLAR",
  "VELA",
  "MAISON NOIR",
];

const avatars = [
  { src: "/images/team-1.webp", alt: "Remodeling partner" },
  { src: "/images/team-2.webp", alt: "Home services founder" },
  { src: "/images/team-3.webp", alt: "Contractor director" },
];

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
      data-ax="0.76"
      data-ay="0.46"
      className="relative pt-24 sm:pt-30 lg:pt-36 pb-10 sm:pb-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Headline & Dual Pill CTAs (matching reference mockup) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="inline-flex items-center gap-2.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-white/75">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Home Remodeling &amp; Growth Agency
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-[38px] sm:text-5xl lg:text-[62px] text-white">
              Marketing that
              <br />
              Drives <span className="text-[#E81C49]">Growth.</span>
            </h1>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-md">
              SEO, websites, social media &amp; paid ads for remodeling
              contractors and ambitious brands — starting with a{" "}
              <strong className="text-white font-semibold">
                100% Free Consultation
              </strong>
              .
            </p>

            {/* Dual Side-by-Side Pill Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={openFreeConsult}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white px-6 py-3 text-xs sm:text-sm font-semibold tracking-tight transition-all duration-200 cursor-pointer shadow-[0_10px_28px_rgba(214,27,68,0.42)]"
              >
                <span>Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="#packages"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-[#060204]/70 hover:bg-white/[0.08] hover:border-white/45 text-white px-5 py-3 text-xs sm:text-sm font-medium tracking-tight transition-all duration-200"
              >
                <span className="h-5 w-5 rounded-full border border-white/40 flex items-center justify-center">
                  <Play className="h-2.5 w-2.5 fill-white text-white ml-0.5" />
                </span>
                <span>View Packages</span>
              </Link>
            </div>
          </motion.div>

          {/* Visual Showcase Frame with Floating +68% Avg. Growth Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <Link
              href="/portfolio"
              className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden border border-white/16 bg-[#070204] shadow-[0_24px_70px_rgba(0,0,0,0.65)] aspect-[16/9]"
            >
              <img
                src="/images/home-hero-agency.webp"
                alt="Katella Digital team reviewing contractor growth analytics"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/80 via-[#040102]/15 to-transparent" />

              {/* Center Play Ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border border-white/50 bg-[#050203]/55 backdrop-blur-md flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D61B44]/85 group-hover:border-[#FF6B8A]">
                  <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                </span>
              </span>

              {/* Floating Bottom-Right +68% Avg. Growth Badge */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 rounded-xl border border-white/18 bg-[#070204]/85 backdrop-blur-xl px-3.5 py-2 flex items-center gap-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                <span className="h-7 w-7 rounded-lg bg-[#D61B44]/20 border border-[#FF5C7F]/35 flex items-center justify-center text-[#FF4D73]">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-display font-extrabold text-sm sm:text-base text-white tabular-nums">
                    +68%
                  </p>
                  <p className="text-[10px] text-white/60">Avg. Growth</p>
                </div>
              </div>
            </Link>

            {/* Compact Avatar Trust Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-2">
                {avatars.map((av) => (
                  <img
                    key={av.src}
                    src={av.src}
                    alt={av.alt}
                    className="h-7 w-7 rounded-full object-cover border-2 border-[#050203]"
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-white/70">
                <strong className="text-white font-bold">250+</strong> Brands
                &amp; contractors trust us
              </p>
            </div>
          </motion.div>
        </div>

        {/* Inline Trusted By Growing Brands Strip (matching mockup) */}
        <div className="mt-10 sm:mt-14 pt-6 border-t border-white/10">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.26em] text-white/45 mb-4">
            Trusted by growing brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2.5">
            {trustedBrands.map((brand, idx) => (
              <div key={brand} className="flex items-center gap-6 sm:gap-10">
                <span className="font-display font-semibold text-xs sm:text-sm tracking-[0.2em] text-white/65 hover:text-white transition-colors">
                  {brand}
                </span>
                {idx < trustedBrands.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-3.5 w-px bg-white/15"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
