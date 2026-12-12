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
      className="relative pt-28 sm:pt-36 lg:pt-44 pb-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Headline & Dual Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-7"
          >
            <p className="inline-flex items-center gap-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/80">
              <span className="h-[2px] w-7 bg-[#D61B44] inline-block" />
              Home Remodeling &amp; Growth Agency
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.01] text-[44px] sm:text-6xl lg:text-[74px] text-white">
              Marketing that
              <br />
              Drives <span className="text-[#E81C49]">Growth.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-xl">
              SEO, websites, social media &amp; paid ads for remodeling
              contractors and ambitious brands — starting with a{" "}
              <strong className="text-white font-semibold">
                100% Free Consultation
              </strong>
              .
            </p>

            {/* Dual Side-by-Side Pill Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={openFreeConsult}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white px-7 py-4 text-sm sm:text-base font-semibold tracking-tight transition-all duration-200 cursor-pointer shadow-[0_12px_32px_rgba(214,27,68,0.45)]"
              >
                <span>Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="#packages"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#060204]/70 hover:bg-white/[0.08] hover:border-white/45 text-white px-6 py-4 text-sm sm:text-base font-medium tracking-tight transition-all duration-200"
              >
                <span className="h-6 w-6 rounded-full border border-white/40 flex items-center justify-center">
                  <Play className="h-3 w-3 fill-white text-white ml-0.5" />
                </span>
                <span>View Packages</span>
              </Link>
            </div>
          </motion.div>

          {/* Large Visual Showcase Frame with Floating +68% Avg. Growth Pill */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <Link
              href="/portfolio"
              className="group relative block rounded-3xl overflow-hidden border border-white/18 bg-[#070204] shadow-[0_28px_80px_rgba(0,0,0,0.68)] aspect-[16/10]"
            >
              <img
                src="/images/home-hero-agency.webp"
                alt="Katella Digital team reviewing contractor growth analytics"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/82 via-[#040102]/15 to-transparent" />

              {/* Center Play Ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-white/55 bg-[#050203]/55 backdrop-blur-md flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D61B44]/85 group-hover:border-[#FF6B8A]">
                  <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-white text-white ml-0.5" />
                </span>
              </span>

              {/* Floating Bottom-Right +68% Avg. Growth Badge */}
              <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-2xl border border-white/20 bg-[#070204]/88 backdrop-blur-xl px-4 py-3 flex items-center gap-3 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
                <span className="h-9 w-9 rounded-xl bg-[#D61B44]/22 border border-[#FF5C7F]/40 flex items-center justify-center text-[#FF4D73]">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="font-display font-extrabold text-lg sm:text-xl text-white tabular-nums">
                    +68%
                  </p>
                  <p className="text-xs text-white/65">Avg. Growth</p>
                </div>
              </div>
            </Link>

            {/* Avatar Trust Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-3.5">
              <div className="flex -space-x-2.5">
                {avatars.map((av) => (
                  <img
                    key={av.src}
                    src={av.src}
                    alt={av.alt}
                    className="h-9 w-9 rounded-full object-cover border-2 border-[#050203]"
                  />
                ))}
              </div>
              <p className="text-sm sm:text-base text-white/75">
                <strong className="text-white font-bold">250+</strong> Brands
                &amp; contractors trust us
              </p>
            </div>
          </motion.div>
        </div>

        {/* Inline Trusted By Growing Brands Strip */}
        <div className="mt-14 sm:mt-20 pt-8 border-t border-white/10">
          <p className="text-center font-mono text-xs uppercase tracking-[0.26em] text-white/50 mb-5">
            Trusted by growing brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-3">
            {trustedBrands.map((brand, idx) => (
              <div key={brand} className="flex items-center gap-8 sm:gap-12">
                <span className="font-display font-semibold text-sm sm:text-base tracking-[0.2em] text-white/70 hover:text-white transition-colors">
                  {brand}
                </span>
                {idx < trustedBrands.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-4 w-px bg-white/15"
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
