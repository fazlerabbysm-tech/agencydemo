"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Eye, Sparkles } from "lucide-react";
import { WEB_DEMO_TEMPLATES, type WebDemoTemplate } from "@/data/web-demos";

const TRADES: Array<"All" | WebDemoTemplate["trade"]> = [
  "All",
  "Roofing",
  "Plumbing",
  "HVAC",
  "Remodeling & Handyman",
];

export default function WebDemosShowcase() {
  const [selectedTrade, setSelectedTrade] =
    useState<(typeof TRADES)[number]>("All");

  const filtered =
    selectedTrade === "All"
      ? WEB_DEMO_TEMPLATES
      : WEB_DEMO_TEMPLATES.filter((d) => d.trade === selectedTrade);

  return (
    <section className="py-12 sm:py-16 border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5C7F]/40 bg-[#EB0F38]/15 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#FF8CA4]">
              <Sparkles className="h-3 w-3 text-[#FF4D73]" />
              Live Website Demos
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Contractor Websites{" "}
              <span className="italic font-light text-[#FF6B8A]">
                We Can Build For You
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Explore real, high-converting contractor website layouts across
              roofing, plumbing, HVAC, and home remodeling. Every build is
              customized to your brand, city, and lead-capture goals.
            </p>
          </div>

          {/* Trade Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {TRADES.map((trade) => {
              const active = selectedTrade === trade;
              return (
                <button
                  key={trade}
                  type="button"
                  onClick={() => setSelectedTrade(trade)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                    active
                      ? "border-[#FF5C7F]/75 bg-[#EB0F38] text-white shadow-[0_6px_18px_rgba(235,15,56,0.35)]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/30"
                  }`}
                >
                  {trade}
                </button>
              );
            })}
          </div>
        </div>

        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((demo) => (
            <article
              key={demo.slug}
              className="kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Visual Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0c0205] border-b border-white/10">
                  <img
                    src={demo.image}
                    alt={`${demo.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0204] via-[#0b0204]/25 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-[#FF5C7F]/45 bg-[#090204]/80 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                    {demo.trade}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-bold text-xl text-white leading-snug">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {demo.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {demo.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links (Noindex Live Preview on our domain) */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <Link
                  href={`/preview/${demo.slug}`}
                  rel="nofollow"
                  className="kd-cta-glow flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={`/demos/${demo.slug}/index.html`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  title="Open raw HTML demo in new tab"
                  aria-label={`Open ${demo.title} raw HTML demo`}
                  className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white hover:text-[#050203] text-white transition-colors shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
