"use client";

import { Award, BarChart3, Calendar } from "lucide-react";

export default function StatsValues() {
  const openFreeCall = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", {
        detail: { service: "Free 30-Min Strategy Consultation" },
      })
    );
  };

  return (
    <section id="proof" className="py-16 sm:py-20 bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Wide Card — 1 & 3-Month Reporting */}
          <div className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[#D61B44] font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
                <BarChart3 className="h-4 w-4" />
                Transparent Accountability
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-950 tracking-tight">
                Clear 1-Month &amp; 3-Month Reporting
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 max-w-xl">
                No confusing vanity metrics. Every 30 and 90 days you see
                tracked calls, cost per lead, and map rankings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-5 space-y-1.5">
                <p className="font-mono text-xs font-bold text-[#D61B44]">
                  EVERY 1 MONTH
                </p>
                <p className="font-display font-bold text-lg text-neutral-950">
                  Live Call &amp; Lead Scorecard
                </p>
                <p className="text-xs text-neutral-600">
                  Phone calls, form leads, ad spend &amp; Google Maps movement.
                </p>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-5 space-y-1.5">
                <p className="font-mono text-xs font-bold text-[#D61B44]">
                  EVERY 3 MONTHS
                </p>
                <p className="font-display font-bold text-lg text-neutral-950">
                  90-Day ROI &amp; Scale Audit
                </p>
                <p className="text-xs text-neutral-600">
                  Revenue attribution &amp; next-quarter expansion roadmap.
                </p>
              </div>
            </div>
          </div>

          {/* Right Stacked Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex-1 rounded-3xl bg-[#0B090A] text-white p-7 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[#FF5C7F] font-mono text-[11px] uppercase tracking-[0.2em]">
                <Award className="h-4 w-4" />
                Proven Agency Pedigree
              </div>
              <p className="font-display font-extrabold text-3xl text-white">
                30+ Remodeling Projects
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                Led by a former Project Manager at a reputable Missouri-based
                digital agency across SEO and web builds.
              </p>
            </div>

            <button
              type="button"
              onClick={openFreeCall}
              className="rounded-3xl bg-[#D61B44] hover:bg-[#b91539] text-white p-7 text-left transition-colors cursor-pointer flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                  Zero Obligation
                </p>
                <p className="font-display font-extrabold text-2xl text-white mt-1">
                  100% Free Strategy Call
                </p>
              </div>
              <span className="h-11 w-11 rounded-full bg-white text-[#D61B44] flex items-center justify-center shrink-0">
                <Calendar className="h-5 w-5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
