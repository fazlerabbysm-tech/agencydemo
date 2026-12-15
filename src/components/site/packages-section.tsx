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
    tag: "Most Popular",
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
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-2">
              Transparent Monthly Pricing
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] text-neutral-950 ${
                compactHeading ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Simple packages. Clear 1 &amp; 3-month reporting.
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-700 hover:text-[#D61B44] transition-colors shrink-0"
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
              className={`rounded-3xl p-7 flex flex-col justify-between gap-6 transition-all ${
                plan.popular
                  ? "bg-[#0B090A] text-white border border-neutral-800 shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                  : "bg-white text-neutral-900 border border-neutral-200 shadow-xs"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-xl">
                    {plan.name}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      plan.popular
                        ? "bg-[#D61B44] text-white"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {plan.tag}
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl tabular-nums">
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.popular ? "text-white/60" : "text-neutral-500"
                    }`}
                  >
                    / month
                  </span>
                </div>

                <ul
                  className={`space-y-2.5 pt-3 border-t ${
                    plan.popular ? "border-white/10" : "border-neutral-100"
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-center gap-2.5 text-sm ${
                        plan.popular ? "text-white/85" : "text-neutral-700"
                      }`}
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          plan.popular ? "text-[#FF5C7F]" : "text-[#D61B44]"
                        }`}
                      />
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
                    ? "bg-[#D61B44] hover:bg-[#b91539] text-white"
                    : "bg-neutral-950 hover:bg-[#D61B44] text-white"
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Clean Single-Row Custom + Free Consult Bar */}
        <div className="mt-5 rounded-2xl border border-neutral-200 bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-neutral-600">
            <SlidersHorizontal className="h-4 w-4 text-[#D61B44] shrink-0" />
            <span>
              Need a custom mix or just advice?{" "}
              <strong className="text-neutral-950">
                Strategy consultations are 100% free.
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => openModal("Custom Package / Free Consultation")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61B44] hover:text-neutral-950 transition-colors cursor-pointer shrink-0"
          >
            Request Custom Plan
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
