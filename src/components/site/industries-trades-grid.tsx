"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Hammer,
  Home,
  Plus,
  Wind,
  Zap,
} from "lucide-react";

export interface CoreTradeCard {
  slug: string;
  name: string;
  shortLabel: string;
  headline: string;
  desc: string;
  points: string[];
}

const TRADE_ICONS: Record<string, typeof Home> = {
  roofing: Home,
  electrical: Zap,
  plumbing: Droplets,
  hvac: Wind,
  "general-remodeling": Hammer,
};

export default function IndustriesTradesGrid({
  trades,
}: {
  trades: CoreTradeCard[];
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
      {trades.map((trade, idx) => {
        const Icon = TRADE_ICONS[trade.slug] || Hammer;
        const isOpen = activeSlug === trade.slug;

        return (
          <article
            key={trade.slug}
            onMouseEnter={() => {
              if (
                typeof window !== "undefined" &&
                window.matchMedia("(hover: hover)").matches
              ) {
                setActiveSlug(trade.slug);
              }
            }}
            onMouseLeave={() => {
              if (
                typeof window !== "undefined" &&
                window.matchMedia("(hover: hover)").matches
              ) {
                setActiveSlug((prev) => (prev === trade.slug ? null : prev));
              }
            }}
            onClick={() =>
              setActiveSlug((prev) => (prev === trade.slug ? null : trade.slug))
            }
            className={`kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-6 sm:p-7 cursor-pointer transition-all duration-300 ${
              isOpen
                ? "border-[#FF5C7F]/65 shadow-[0_22px_56px_rgba(215,15,55,0.28)]"
                : ""
            }`}
          >
            {/* Minimal Initial Header */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="kd-icon-box h-11 w-11 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF8CA4]">
                  0{idx + 1} · {trade.shortLabel}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  isOpen
                    ? "border-[#FF5C7F]/75 bg-[#EB0F38] text-white"
                    : "border-white/15 bg-white/[0.04] text-white/70"
                }`}
              >
                <Plus
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
              {trade.name}
            </h3>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-white/60 mt-2">
              {trade.headline}
            </p>

            {/* Reveal Details on Hover (Desktop) or Tap (Mobile) */}
            {isOpen && (
              <div className="mt-5 pt-5 border-t border-white/12 space-y-4">
                <p className="text-sm text-white/75 leading-relaxed">
                  {trade.desc}
                </p>

                <ul className="space-y-2">
                  {trade.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FF4D73] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <Link
                    href="/packages"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#FF8CA4] hover:text-white transition-colors"
                  >
                    <span>See {trade.shortLabel} Growth Plans</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
