"use client";

import Link from "next/link";
import { ArrowUpRight, Check, SlidersHorizontal } from "lucide-react";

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
    <section id="packages" className="py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-2">
              Monthly Growth Packages
            </p>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] text-neutral-950 ${
                compactHeading ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Start with our $1,000/mo Pilot
            </h2>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-700 hover:text-[#D61B44] transition-colors shrink-0"
          >
            Full Plan Comparison
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tier 1 — Featured Wide Horizontal Pilot Banner */}
        <div className="rounded-3xl bg-[#0B090A] text-white p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="lg:col-span-4 space-y-2">
            <span className="inline-block rounded-full bg-[#D61B44] px-3 py-1 text-[11px] font-semibold text-white">
              Most Popular · Existing Website
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
              Growth Pilot
            </h3>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-extrabold text-4xl sm:text-5xl">
                $1,000
              </span>
              <span className="text-sm text-white/60">/ month</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/85">
            {[
              "Local & Google Maps SEO",
              "Website Maintenance & CRO",
              "Social Media Management",
              "1 & 3-Month ROI Reporting",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#FF5C7F] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={() => openModal("Growth Plan — $1,000/mo Pilot")}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D61B44] hover:bg-[#b91539] text-white px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Start $1,000 Pilot</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tier 2 & 3 — Side-by-Side Launch & Scale */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-neutral-200 bg-white p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                    Starting Fresh · No Site Yet
                  </span>
                  <h3 className="font-display font-bold text-2xl text-neutral-950">
                    Launch Plan
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-display font-extrabold text-3xl text-neutral-950">
                    $1,250
                  </span>
                  <span className="text-xs text-neutral-500"> / mo</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-neutral-700 pt-2 border-t border-neutral-100">
                {[
                  "Custom contractor website",
                  "Local SEO foundation",
                  "Social media launch",
                  "1 & 3-month reporting",
                ].map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#D61B44] shrink-0" />
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openModal("Launch Plan — $1,250/mo")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 hover:bg-[#D61B44] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
            >
              Start Launch <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                    Max Leads + Paid Ads
                  </span>
                  <h3 className="font-display font-bold text-2xl text-neutral-950">
                    Scale Plan
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-display font-extrabold text-3xl text-neutral-950">
                    $2,500
                  </span>
                  <span className="text-xs text-neutral-500"> / mo</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-neutral-700 pt-2 border-t border-neutral-100">
                {[
                  "Everything in Growth",
                  "Google & Meta PPC Ads",
                  "Conversion landing pages",
                  "Bi-weekly + 3-mo reviews",
                ].map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#D61B44] shrink-0" />
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openModal("Scale Plan — $2,500/mo")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 hover:bg-[#D61B44] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
            >
              Start Scale <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Custom Bar */}
        <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-neutral-600">
            <SlidersHorizontal className="h-4 w-4 text-[#D61B44] shrink-0" />
            <span>
              Want a single service or custom scope?{" "}
              <strong className="text-neutral-950">
                Consultations are 100% free.
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => openModal("Custom Package / Free Consultation")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61B44] hover:text-neutral-950 transition-colors cursor-pointer shrink-0"
          >
            Request Custom Plan <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
