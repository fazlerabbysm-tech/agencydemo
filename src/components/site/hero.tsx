"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Globe,
  Megaphone,
  Search,
  Share2,
} from "lucide-react";

type TradeKey = "roofer" | "plumber" | "electrician" | "hvac" | "remodeler";

const TRADES: {
  id: TradeKey;
  label: string;
  metric: string;
  metricLabel: string;
  focus: string;
  timeline: string;
}[] = [
  {
    id: "roofer",
    label: "Roofer",
    metric: "+185%",
    metricLabel: "Inspection Calls",
    focus: "Storm & Replacement SEO + Local PPC",
    timeline: "30 & 90-Day ROI Tracking",
  },
  {
    id: "plumber",
    label: "Plumber",
    metric: "3.8x",
    metricLabel: "Ad & Map ROAS",
    focus: "Emergency Search Ads + Fast Call Site",
    timeline: "Monthly & 3-Mo Call Reports",
  },
  {
    id: "electrician",
    label: "Electrician",
    metric: "+140%",
    metricLabel: "Booked Estimates",
    focus: "Panel & EV Charger Pages + Google Maps",
    timeline: "Monthly & 3-Mo Lead Reports",
  },
  {
    id: "hvac",
    label: "HVAC",
    metric: "42+",
    metricLabel: "Leads / Month",
    focus: "Seasonal PPC + Local SEO Authority",
    timeline: "1 & 3-Month Revenue Review",
  },
  {
    id: "remodeler",
    label: "Remodeler",
    metric: "30+",
    metricLabel: "Projects Delivered",
    focus: "Kitchen/Bath Portfolio Web + SEO + Social",
    timeline: "99Creatives (MO) Proven Playbook",
  },
];

export default function Hero() {
  const [selectedTrade, setSelectedTrade] = useState<TradeKey>("roofer");
  const active = TRADES.find((t) => t.id === selectedTrade) || TRADES[0];

  const openModal = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section id="home" className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left — Clean, Low-Text Editorial Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-[#E81C49]" />
              <span>30+ Remodeling Projects Led at 99Creatives (MO)</span>
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[64px] text-white">
              More Booked Jobs for{" "}
              <span className="text-[#E81C49]">Home Contractors.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-lg">
              Web dev, local SEO, PPC &amp; social media for roofers, plumbers,
              electricians, HVAC, and remodelers — with clear{" "}
              <span className="text-white font-medium">1 &amp; 3-month reporting</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => openModal("Free 30-Min Strategy Consultation")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#E81C49] hover:bg-[#ff2857] text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-all cursor-pointer shadow-[0_8px_28px_rgba(232,28,73,0.35)]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Free Call</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-white px-6 py-3.5 text-sm sm:text-base font-medium transition-all"
              >
                <span>View Packages</span>
              </Link>
            </div>
          </motion.div>

          {/* Right — Clean Interactive Trade Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-white/12 bg-[#090305]/90 backdrop-blur-xl p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.6)] space-y-6">
              {/* Trade Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {TRADES.map((t) => {
                  const isActive = t.id === selectedTrade;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTrade(t.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#E81C49] text-white shadow-[0_4px_14px_rgba(232,28,73,0.4)]"
                          : "bg-white/[0.05] text-white/65 hover:text-white hover:bg-white/[0.1]"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Trade Metric & Channels */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  <div className="flex items-end justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                        {active.label} Growth Benchmark
                      </p>
                      <p className="text-sm text-white/85 font-medium mt-1">
                        {active.focus}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#FF5C7F] tabular-nums">
                        {active.metric}
                      </p>
                      <p className="text-[11px] text-white/55">
                        {active.metricLabel}
                      </p>
                    </div>
                  </div>

                  {/* 4 Clean Service Chips */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { icon: Globe, label: "Web Development" },
                      { icon: Search, label: "Local & Organic SEO" },
                      { icon: Megaphone, label: "PPC & Paid Ads" },
                      { icon: Share2, label: "Social Media" },
                    ].map((svc) => {
                      const Icon = svc.icon;
                      return (
                        <div
                          key={svc.label}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs font-medium text-white/85"
                        >
                          <Icon className="h-3.5 w-3.5 text-[#FF5C7F] shrink-0" />
                          <span>{svc.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Clean Reporting & Pilot Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs text-white/65">
                    <span className="inline-flex items-center gap-1.5">
                      <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
                      {active.timeline}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#E81C49]" />
                      $1,000/mo Pilot
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
