"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Globe,
  Megaphone,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { GROWTH_PACKAGES } from "@/data/packages";

const trustedBrands = [
  "ROOFERS",
  "PLUMBERS",
  "ELECTRICIANS",
  "HVAC PROS",
  "REMODELERS",
];

type WebsiteState = "has-site" | "no-site";
type SpeedGoal = "steady" | "fast";

export default function Hero() {
  const [websiteState, setWebsiteState] = useState<WebsiteState>("has-site");
  const [speedGoal, setSpeedGoal] = useState<SpeedGoal>("steady");

  const recommendedPlanId =
    websiteState === "no-site"
      ? "launch-plan"
      : speedGoal === "fast"
        ? "scale-plan"
        : "growth-plan";

  const recommendedPlan =
    GROWTH_PACKAGES.find((p) => p.id === recommendedPlanId) ||
    GROWTH_PACKAGES[1];

  const estimatedLeads =
    recommendedPlanId === "scale-plan"
      ? "28–45+ qualified leads / mo"
      : recommendedPlanId === "growth-plan"
        ? "14–25+ organic leads / mo"
        : "10–18+ launch leads / mo";

  const openModalWithService = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 lg:pt-42 pb-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Side — Crisp Editorial Copy & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-7"
          >
            <p className="inline-flex items-center gap-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/80">
              <span className="h-[2px] w-7 bg-[#D61B44] inline-block" />
              Roofers · Plumbers · Electricians · HVAC · Remodelers
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.01] text-[42px] sm:text-6xl lg:text-[70px] text-white">
              More Trade &amp; Remodeling Jobs.
              <br />
              <span className="text-[#E81C49]">One</span> Proven Partner.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-xl">
              Web dev, local SEO, PPC &amp; social media built for contractors —
              backed by{" "}
              <strong className="text-white font-semibold">
                30+ remodeling projects led at 99Creatives (Missouri)
              </strong>{" "}
              and{" "}
              <strong className="text-white font-semibold">
                clear 1 &amp; 3-month reporting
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

            {/* Clean Quick Highlights */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/70">
              {[
                "100% Free Consultation",
                "Monthly & 3-Month Reporting",
                "30+ Projects Led at 99Creatives (MO)",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full bg-emerald-400/18 border border-emerald-400/50 flex items-center justify-center text-emerald-300">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Side — Interactive Growth Plan Matcher & Live Lead Estimator */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="kd-obsidian-card rounded-3xl p-6 sm:p-8 border-white/18 shadow-[0_28px_84px_rgba(0,0,0,0.68)] space-y-6">
              {/* Interactive Header */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF5C7F]">
                    Interactive Plan Finder
                  </p>
                  <h2 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                    Find your best monthly fit in 2 clicks
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 font-semibold shrink-0">
                  <Sparkles className="h-3 w-3" />
                  Live Match
                </span>
              </div>

              {/* Control 1: Website Status */}
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                  1. Do you already have a website?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: "has-site", label: "Yes, I have a website" },
                      { id: "no-site", label: "No, starting fresh" },
                    ] as const
                  ).map((opt) => {
                    const active = websiteState === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWebsiteState(opt.id)}
                        className={`rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? "border-[#FF5C7F] bg-[#D61B44]/22 text-white shadow-[0_0_20px_rgba(214,27,68,0.28)]"
                            : "border-white/12 bg-white/[0.03] text-white/65 hover:text-white hover:border-white/25"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control 2: Growth Pace (only relevant if they have a site, or shows ads option) */}
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                  2. What&apos;s your lead goal right now?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        id: "steady",
                        label: "Steady SEO + Social",
                        sub: "Organic & Maps growth",
                      },
                      {
                        id: "fast",
                        label: "Fast Scale + Paid Ads",
                        sub: "Google + Meta lead ads",
                      },
                    ] as const
                  ).map((opt) => {
                    const disabled = websiteState === "no-site";
                    const active = !disabled && speedGoal === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSpeedGoal(opt.id)}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                          disabled
                            ? "border-white/8 bg-white/[0.02] opacity-45 cursor-not-allowed"
                            : active
                              ? "border-[#FF5C7F] bg-[#D61B44]/22 text-white shadow-[0_0_20px_rgba(214,27,68,0.28)] cursor-pointer"
                              : "border-white/12 bg-white/[0.03] text-white/65 hover:text-white hover:border-white/25 cursor-pointer"
                        }`}
                      >
                        <span className="block text-xs sm:text-sm font-semibold">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] text-white/50 mt-0.5">
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Recommended Plan Output Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={recommendedPlan.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-[#FF5C7F]/40 bg-gradient-to-br from-[#4f0818]/55 via-[#180308]/80 to-[#060204]/95 p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                        Recommended · {recommendedPlan.badge}
                      </span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                        {recommendedPlan.name}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-extrabold text-3xl sm:text-4xl text-white tabular-nums">
                          {recommendedPlan.startingPrice}
                        </span>
                        <span className="font-mono text-xs uppercase text-[#FF6B8A] font-semibold">
                          / mo
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-300 font-medium inline-flex items-center gap-1 mt-0.5">
                        <TrendingUp className="h-3 w-3" />
                        {estimatedLeads}
                      </p>
                    </div>
                  </div>

                  {/* Included Channel Chips */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        label: "Local & Organic SEO",
                        icon: Search,
                        active: true,
                      },
                      {
                        label:
                          recommendedPlan.id === "launch-plan"
                            ? "New Web Dev + Care"
                            : "Web Development",
                        icon: Globe,
                        active: true,
                      },
                      {
                        label: "Social Media",
                        icon: Share2,
                        active: true,
                      },
                      {
                        label: "PPC & Paid Ads",
                        icon: Megaphone,
                        active: recommendedPlan.id === "scale-plan",
                      },
                    ].map((ch) => {
                      const Icon = ch.icon;
                      return (
                        <span
                          key={ch.label}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border ${
                            ch.active
                              ? "border-emerald-400/40 bg-emerald-500/12 text-emerald-200"
                              : "border-white/10 bg-white/[0.03] text-white/35 line-through"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          {ch.label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        openModalWithService(recommendedPlan.contactOptionValue)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/92 text-[#050203] px-5 py-3.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
                    >
                      <span>Start {recommendedPlan.name}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <Link
                      href="/packages"
                      className="inline-flex items-center justify-center rounded-full border border-white/22 bg-white/[0.05] hover:bg-white/[0.12] px-4 py-3.5 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                    >
                      Details
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Inline Built For Trades Strip */}
        <div className="mt-14 sm:mt-20 pt-8 border-t border-white/10">
          <p className="text-center font-mono text-xs uppercase tracking-[0.26em] text-white/50 mb-5">
            Built for high-trust home service &amp; remodeling trades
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
