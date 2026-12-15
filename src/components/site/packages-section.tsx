"use client";

import Link from "next/link";
import { ArrowUpRight, Check, SlidersHorizontal } from "lucide-react";

const PLANS = [
  {
    id: "launch-plan",
    name: "Launch",
    tag: "Need a new website",
    price: "$1,250",
    popular: false,
    features: [
      "Custom contractor website",
      "Local SEO foundation",
      "Social media setup",
      "Monthly & 3-month reports",
    ],
    cta: "Start Launch",
    modalValue: "Launch Plan — $1,250/mo",
  },
  {
    id: "growth-plan",
    name: "Growth Pilot",
    tag: "Most Popular · Have a site",
    price: "$1,000",
    popular: true,
    features: [
      "Local & Google Maps SEO",
      "Website care & conversion CRO",
      "Social media management",
      "Monthly & 3-month ROI reports",
    ],
    cta: "Start $1,000 Pilot",
    modalValue: "Growth Plan — $1,000/mo Pilot",
  },
  {
    id: "scale-plan",
    name: "Scale",
    tag: "Max leads + Paid Ads",
    price: "$2,500",
    popular: false,
    features: [
      "Everything in Growth",
      "Google & Meta PPC Ads",
      "Dedicated landing pages",
      "Bi-weekly + 3-mo reviews",
    ],
    cta: "Start Scale",
    modalValue: "Scale Plan — $2,500/mo",
  },
];

export default function PackagesSection({
  compactHeading = false,
}: {
  compactHeading?: boolean;
}) {
  const openModal = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section id="packages" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-2">
              Transparent Monthly Pricing
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] text-white ${
                compactHeading ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Simple packages. Clear 1 &amp; 3-month reporting.
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-1 text-sm font-semibold text-white/75 hover:text-white transition-colors shrink-0"
          >
            Full Comparison
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Clean 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all ${
                plan.popular
                  ? "border border-[#E81C49]/70 bg-gradient-to-b from-[#2b0610]/70 to-[#090305] shadow-[0_20px_60px_rgba(232,28,73,0.18)]"
                  : "border border-white/12 bg-white/[0.025]"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-xl text-white">
                    {plan.name}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      plan.popular
                        ? "bg-[#E81C49] text-white"
                        : "bg-white/[0.06] text-white/65"
                    }`}
                  >
                    {plan.tag}
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl text-white tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-white/55">/ month</span>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-white/10">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-white/80"
                    >
                      <Check className="h-4 w-4 text-[#FF5C7F] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openModal(plan.modalValue)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
                  plan.popular
                    ? "bg-[#E81C49] hover:bg-[#ff2857] text-white"
                    : "bg-white/[0.08] hover:bg-white/[0.15] text-white"
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Clean Single-Row Custom + Free Consult Bar */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-white/80">
            <SlidersHorizontal className="h-4 w-4 text-[#FF5C7F] shrink-0" />
            <span>
              Need a custom mix or just advice?{" "}
              <strong className="text-white">
                Strategy consultations are 100% free.
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => openModal("Custom Package / Free Consultation")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            Request Custom Plan
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
