"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Minus,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  GROWTH_PACKAGES,
  PACKAGE_COMPARISON_ROWS,
  type GrowthPackage,
} from "@/data/packages";

const PILOT_STEPS = [
  {
    step: "01",
    title: "Free 30-Min Audit",
    desc: "We review your current website, Google Maps rankings, and local competitors — zero cost or pressure.",
  },
  {
    step: "02",
    title: "$1,000 Pilot Month",
    desc: "Experience our execution, communication, and lead quality first before making any long-term commitment.",
  },
  {
    step: "03",
    title: "1-Year Brand Partnership",
    desc: "Once you love the results, we take full ownership of your marketing with clear monthly & 3-month reporting.",
  },
];

const PACKAGE_FAQS = [
  {
    q: "How does the $1,000/mo Growth Pilot Program work?",
    a: "If you already have a website, you can start with our $1,000/mo Pilot to test our SEO, website care, and social media execution first. Once you see the quality and results, we transition into a 1-Year Full Brand Partnership.",
  },
  {
    q: "What is the difference between Launch Plan and Growth Plan?",
    a: "Launch Plan ($1,250/mo) is built for contractors who don't have a website yet — it includes a custom contractor website build plus ongoing maintenance, local SEO, and social setup. Growth Plan ($1,000/mo Pilot) is for contractors who already have a website and want to grow rankings and leads.",
  },
  {
    q: "Does Scale Plan ($2,500/mo) include Google & Meta ad spend?",
    a: "The $2,500/mo fee covers full-service management of SEO, website care, social media, Google Search Ads, and Facebook/Instagram Lead Ads. Your ad budget is paid directly to Google and Meta so you have 100% transparency.",
  },
  {
    q: "Can I pick just one or two services instead of a full package?",
    a: "Yes! Select the Custom Plan (or book a free consultation) and we'll put together a tailored scope for only the services you need.",
  },
];

function PlanIcon({ id }: { id: GrowthPackage["id"] }) {
  if (id === "launch-plan") return <Rocket className="h-5 w-5 text-[#FF6B8A]" />;
  if (id === "growth-plan")
    return <TrendingUp className="h-5 w-5 text-white" />;
  return <Zap className="h-5 w-5 text-[#FF6B8A]" />;
}

function ComparisonCell({
  val,
  highlighted = false,
}: {
  val: string | boolean;
  highlighted?: boolean;
}) {
  if (val === true) {
    return (
      <span className="inline-flex h-7 w-7 rounded-full bg-emerald-400/18 border border-emerald-400/50 text-emerald-300 items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.3)]">
        <Check className="h-4 w-4 stroke-[2.8]" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-7 w-7 rounded-full bg-white/[0.03] border border-white/10 text-white/25 items-center justify-center">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1 rounded-full border whitespace-nowrap ${
        highlighted
          ? "bg-emerald-400/14 border-emerald-400/40 text-emerald-200"
          : "bg-white/[0.04] border-white/14 text-white/85"
      }`}
    >
      <Check className="h-3.5 w-3.5 text-emerald-300 shrink-0 stroke-[2.8]" />
      {val}
    </span>
  );
}

export default function PackagesPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openModalWithService = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
      {/* 01 — Hero */}
      <section
        data-shape="prism"
        data-ax="0.80"
        data-ay="0.46"
        className="pb-14 sm:pb-18"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF5C7F] mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF5C7F]" />
            Monthly Packages
          </p>
          <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-4xl sm:text-6xl lg:text-[68px] text-white max-w-4xl">
            Simple, clear packages for{" "}
            <span className="italic font-light text-[#FF6B8A]">
              every stage of growth.
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
            Start with a{" "}
            <strong className="text-white">$1,000/mo Pilot</strong> or build
            from scratch —{" "}
            <strong className="text-white">100% Free Consultation</strong>{" "}
            included.
          </p>
        </div>
      </section>

      {/* 02 — 3-Column Package Cards */}
      <section
        data-shape="growth-arrow"
        data-ax="0.22"
        data-ay="0.50"
        className="py-10 sm:py-14 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {GROWTH_PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative flex flex-col rounded-3xl p-7 sm:p-9 transition-all duration-300 kd-obsidian-card kd-obsidian-card-hover ${
                  pkg.featured
                    ? "border-2 border-[#FF2E55] shadow-[0_28px_84px_rgba(235,15,56,0.28)] lg:-translate-y-2"
                    : "border border-white/25 hover:border-[#FF2E55]/55"
                }`}
              >
                {pkg.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF5C7F] to-transparent"
                  />
                )}

                {/* Card Header */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                        pkg.featured
                          ? "bg-[#D61B44] border-[#FF6B8A]/60 shadow-[0_8px_24px_rgba(214,27,68,0.45)]"
                          : "bg-white/[0.04] border-white/15"
                      }`}
                    >
                      <PlanIcon id={pkg.id} />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#FF6B8A]">
                      Plan {pkg.planNo} · {pkg.audienceTag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-display font-bold text-3xl tracking-tight text-white leading-tight">
                      {pkg.name}
                    </h2>
                    {pkg.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D61B44]/25 border border-[#FF5C7F]/45 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FFD0DA]">
                        <Sparkles className="h-3 w-3 text-[#FF5C7F]" />
                        Pilot
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] text-white/70 leading-relaxed">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Price Block with explicit "/ month" */}
                <div className="relative z-10 mt-6 pb-6 border-b border-white/12">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-extrabold text-5xl sm:text-[52px] tracking-tight text-white leading-none tabular-nums">
                      {pkg.startingPrice}
                    </span>
                    <span className="font-mono text-sm uppercase tracking-[0.14em] text-[#FF6B8A] font-semibold">
                      {pkg.priceUnit}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-white/55">
                    {pkg.priceSublabel}
                  </p>
                </div>

                {/* Clean Title-Only Checklist */}
                <div className="relative z-10 mt-6 flex-1">
                  <ul className="space-y-3.5">
                    {pkg.visualItems.map((item) => (
                      <li key={item.title} className="flex items-center gap-3">
                        <span className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 bg-emerald-400/15 border border-emerald-400/45 text-emerald-300">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-white/90 leading-snug">
                          {item.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Bottom CTA */}
                <div className="relative z-10 mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => openModalWithService(pkg.contactOptionValue)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase cursor-pointer transition-all duration-200 ${
                      pkg.featured
                        ? "bg-white text-[#050203] hover:bg-white/92 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                        : "border border-white/22 bg-white/[0.05] text-white hover:bg-white hover:text-[#050203]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Compare Packages Scroll Button */}
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("package-comparison-table")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] hover:bg-white hover:text-[#050203] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
            >
              <span>Compare Packages</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Custom Plan + 100% Free Consultation Callout */}
          <div className="mt-8 rounded-3xl border border-white/18 bg-gradient-to-r from-[#180308]/90 via-[#090204]/95 to-[#050102] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <span className="h-11 w-11 rounded-2xl bg-[#EB0F38]/18 border border-[#FF2E55]/40 text-[#FF2E55] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <h3 className="font-display font-bold text-xl text-white">
                    Need a Custom Plan?
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/12 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    100% Free Consultation Included
                  </span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Only need SEO, a new website, or paid ads by itself? Build a
                  custom scope tailored to your trade and budget — starting with
                  a free 30-minute strategy call.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openModalWithService("Custom Plan — Pick Individual Services")
              }
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white hover:text-[#050203] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
            >
              <span>Request Custom Plan</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* 02B — How Our $1,000 Pilot → 1-Year Partnership Works */}
          <div className="mt-16 md:mt-20">
            <div className="text-center mb-10">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF2E55]">
                How It Works
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
                Start with a Pilot.{" "}
                <span className="italic font-light text-[#FF6B8A]">
                  Scale for the year.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PILOT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="kd-obsidian-card rounded-2xl p-6 sm:p-7 space-y-3"
                >
                  <span className="inline-flex font-mono text-xs font-bold tracking-[0.18em] text-[#FF2E55]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 03 — Compare All 3 Plans at a Glance Table */}
          <div
            id="package-comparison-table"
            className="mt-16 md:mt-24 scroll-mt-24"
          >
            <div className="text-center mb-10">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF5C7F]">
                Quick Comparison
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
                Compare all 3 plans{" "}
                <span className="italic font-light text-[#FF6B8A]">
                  at a glance
                </span>
              </h2>
            </div>

            <div className="rounded-3xl overflow-hidden kd-obsidian-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/14 bg-white/[0.03]">
                      <th className="py-5 px-6 font-mono text-xs tracking-[0.18em] uppercase text-white/55">
                        Capability
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Launch Plan
                        <span className="block font-mono text-xs font-normal text-[#FF8CA4] mt-0.5">
                          $1,250 / mo
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white bg-[#D61B44]/14">
                        Growth Plan ★
                        <span className="block font-mono text-xs font-normal text-emerald-300 mt-0.5">
                          $1,000 / mo · Pilot
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Scale Plan
                        <span className="block font-mono text-xs font-normal text-[#FF8CA4] mt-0.5">
                          $2,500 / mo
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PACKAGE_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.capability}
                        className="border-b border-white/[0.08] last:border-b-0 hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="py-4 px-6 text-sm sm:text-[15px] font-medium text-white/90">
                          {row.capability}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <ComparisonCell val={row.launch} />
                        </td>
                        <td className="py-4 px-4 text-center bg-[#D61B44]/[0.06]">
                          <ComparisonCell val={row.growth} highlighted />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <ComparisonCell val={row.scale} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  openModalWithService("Free 30-Min Strategy Consultation")
                }
                className="kd-cta-glow inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 03B — Package FAQs */}
          <div className="mt-16 md:mt-20 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#FF2E55]">
                Common Questions
              </span>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-white">
                Package &amp; Pilot FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {PACKAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="kd-obsidian-card rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#FF2E55] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-4 text-sm text-white/70 leading-relaxed border-t border-white/[0.08] pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
