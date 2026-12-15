"use client";

import Link from "next/link";
import { ArrowUpRight, BarChart3, Calendar, CheckCircle2 } from "lucide-react";

const TRADES = [
  "Roofers",
  "Plumbers",
  "Electricians",
  "HVAC Contractors",
  "Kitchen & Bath Remodelers",
];

export default function Hero() {
  const openModal = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="home"
      className="relative bg-[#0B090A] text-white pt-28 sm:pt-36 lg:pt-40 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-[#D61B44]/15 blur-[120px]"
      />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left — Bold Editorial Headline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-white/85">
              <span className="h-2 w-2 rounded-full bg-[#D61B44]" />
              <span>
                30+ Remodeling Projects Led at a Reputable Missouri Agency
              </span>
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-5xl lg:text-[64px] text-white">
              We Build Lead Engines for{" "}
              <span className="text-[#FF4D73]">Home Remodelers</span> &amp;
              Trades.
            </h1>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
              Web development, local SEO, PPC &amp; social media for roofers,
              plumbers, electricians, HVAC, and remodelers — backed by{" "}
              <strong className="text-white font-semibold">
                clear 1 &amp; 3-month reporting
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => openModal("Free 30-Min Strategy Consultation")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#D61B44] hover:bg-[#b91539] text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-all cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Free Call</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] text-white px-6 py-3.5 text-sm sm:text-base font-medium transition-all"
              >
                <span>Start $1,000 Pilot</span>
              </Link>
            </div>
          </div>

          {/* Right — Visual Overlapping Project & Reporting Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#141012] shadow-[0_24px_70px_rgba(0,0,0,0.5)] aspect-[4/3]">
              <img
                src="/images/portfolio-apex-solar.webp"
                alt="Home remodeling and contractor web & SEO showcase"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B090A] via-[#0B090A]/25 to-transparent" />

              {/* Bottom Overlay inside photo */}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                    Roofing · HVAC · Remodeling
                  </p>
                  <p className="font-display font-bold text-lg text-white">
                    +215% Booked Calls
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-neutral-950 px-3 py-1 text-xs font-bold">
                  <BarChart3 className="h-3.5 w-3.5 text-[#D61B44]" />
                  1 &amp; 3-Mo ROI
                </span>
              </div>
            </div>

            {/* Floating Credibility Pill */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 rounded-2xl border border-white/15 bg-[#161214]/95 backdrop-blur-md px-4 py-3 flex items-center gap-3 shadow-xl">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">
                  $1,000/mo Pilot Available
                </p>
                <p className="text-[11px] text-white/60">
                  100% Free 30-Min Audit Included
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Trades Strip */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            Built Exclusively For
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {TRADES.map((trade) => (
              <span
                key={trade}
                className="text-sm font-medium text-white/75"
              >
                {trade}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
