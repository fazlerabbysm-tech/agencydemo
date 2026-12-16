"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type TradeKey = "roofers" | "plumbers" | "electricians" | "hvac" | "remodelers";

interface TradeSpotlight {
  id: TradeKey;
  label: string;
  image: string;
  imageAlt: string;
  caption: string;
  focus: string;
  outcome: string;
  reporting: string;
}

const TRADE_SPOTLIGHTS: TradeSpotlight[] = [
  {
    id: "roofers",
    label: "Roofers",
    image: "/images/editorial/hero-roofing.jpg",
    imageAlt: "Luxury residential standing-seam metal roof remodel at dusk",
    caption: "Roofing & Exterior Restoration",
    focus: "Inspection Site + Maps 3-Pack + Local PPC",
    outcome: "+215% Estimate Requests",
    reporting: "30 & 90-Day Call Attribution",
  },
  {
    id: "plumbers",
    label: "Plumbers",
    image: "/images/editorial/plumbing-hvac.jpg",
    imageAlt: "Custom luxury bath and plumbing fixture installation",
    caption: "Residential Plumbing & Bath",
    focus: "Fast Click-to-Call Site + Emergency Search Ads",
    outcome: "3.8x Booked Dispatch Calls",
    reporting: "Monthly Cost-Per-Call Scorecard",
  },
  {
    id: "electricians",
    label: "Electricians",
    image: "/images/editorial/electrical-exterior.jpg",
    imageAlt: "Contemporary residence with custom architectural lighting",
    caption: "Electrical & Smart Home Upgrades",
    focus: "Panel & EV Charger SEO + Project Social Reels",
    outcome: "Top 3 Maps in 6 Cities",
    reporting: "Monthly & 3-Month Pipeline Review",
  },
  {
    id: "hvac",
    label: "HVAC",
    image: "/images/editorial/plumbing-hvac.jpg",
    imageAlt: "Modern luxury residence with recessed architectural climate vents",
    caption: "HVAC Installation & Service",
    focus: "Seasonal Google PPC + Service-Area SEO",
    outcome: "Year-Round Dispatch Calendar",
    reporting: "30 & 90-Day ROI Breakdown",
  },
  {
    id: "remodelers",
    label: "Kitchen & Bath",
    image: "/images/editorial/kitchen-remodel.jpg",
    imageAlt: "Bespoke dark walnut and Calacatta marble kitchen remodel",
    caption: "Kitchen, Bath & Whole-Home Remodeling",
    focus: "Remodeling Web Dev + Local SEO + Before/After Social",
    outcome: "30+ Remodeling Projects Led",
    reporting: "99Creatives (MO) Proven Playbook",
  },
];

export default function Hero() {
  const [selectedTrade, setSelectedTrade] = useState<TradeKey>("roofers");
  const active =
    TRADE_SPOTLIGHTS.find((t) => t.id === selectedTrade) ?? TRADE_SPOTLIGHTS[0];

  const openModal = (service: string) => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", { detail: { service } })
    );
  };

  return (
    <section
      id="home"
      className="relative pt-[96px] sm:pt-[108px] lg:pt-[112px] pb-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Top Architectural Metadata Rule */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F7F3F4]/12 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A99DA0]"
        >
          <span>Contractor Growth Studio</span>
          <span className="text-[#F7F3F4]/80">
            30+ Remodeling Projects · Ex-99Creatives (MO)
          </span>
        </motion.div>

        {/* Monumental Editorial Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="pt-7 sm:pt-9 pb-7 sm:pb-9"
        >
          <h1 className="font-display font-bold text-[#F7F3F4] tracking-[-0.042em] leading-[0.97] text-[42px] sm:text-[60px] lg:text-[72px] xl:text-[82px] max-w-[17ch]">
            More Booked Jobs for{" "}
            <span className="kd-editorial-serif italic font-normal text-[#FF5C7F] tracking-[-0.02em] pr-1">
              Home
            </span>{" "}
            Contractors.
          </h1>
        </motion.div>

        {/* Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
          {/* Left Column — Positioning, CTAs & Trade Selector */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pt-1"
          >
            <div className="space-y-6">
              <p className="text-base sm:text-[17px] text-[#A99DA0] leading-[1.6] max-w-md">
                Web development, local SEO, PPC, and social media built for
                roofers, plumbers, electricians, HVAC, and remodelers — backed
                by clear{" "}
                <span className="text-[#F7F3F4] font-medium">
                  1-month &amp; 3-month reporting
                </span>
                .
              </p>

              {/* Primary & Secondary Editorial CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="hero-book-call-btn"
                  onClick={() => openModal("Free 30-Min Strategy Consultation")}
                  className="group inline-flex items-center gap-2.5 bg-[#D61B44] hover:bg-[#E81C49] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>Book Free Strategy Call</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <Link
                  href="/packages"
                  id="hero-view-packages-link"
                  className="inline-flex items-center gap-2 border border-[#F7F3F4]/18 hover:border-[#F7F3F4]/45 text-[#F7F3F4] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>View Packages</span>
                </Link>
              </div>

              <div className="flex items-center gap-4 font-mono text-[11px] text-[#6D6064]">
                <span>100% Free Consultation</span>
                <span aria-hidden="true">·</span>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A99DA0] hover:text-[#FF5C7F] underline underline-offset-4 decoration-[#F7F3F4]/25 transition-colors"
                >
                  Direct Calendly Link
                </a>
              </div>
            </div>

            {/* Interactive Trade Selector Strip */}
            <div className="pt-6 border-t border-[#F7F3F4]/12 space-y-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6D6064]">
                Select Your Trade
              </p>
              <div
                role="tablist"
                aria-label="Contractor trades"
                className="flex flex-wrap gap-2"
              >
                {TRADE_SPOTLIGHTS.map((trade) => {
                  const isSelected = trade.id === selectedTrade;
                  return (
                    <button
                      key={trade.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedTrade(trade.id)}
                      className={`px-3.5 py-2 text-xs font-medium tracking-[0.02em] border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#F7F3F4] text-[#040102] border-[#F7F3F4] font-semibold"
                          : "bg-transparent text-[#A99DA0] border-[#F7F3F4]/14 hover:border-[#F7F3F4]/35 hover:text-[#F7F3F4]"
                      }`}
                    >
                      {trade.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column — Architectural Photography Plate + Spec Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="border border-[#F7F3F4]/12 bg-[#0A0507]">
              {/* Image Frame */}
              <div className="relative aspect-[16/9.6] w-full overflow-hidden bg-[#0D0608]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/85 via-[#040102]/15 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5C7F]">
                      Trade Playbook
                    </p>
                    <p className="font-display text-base sm:text-xl font-semibold text-white mt-0.5 leading-snug">
                      {active.caption}
                    </p>
                  </div>
                  <span className="self-start sm:self-auto font-mono text-[11px] sm:text-xs font-semibold text-white bg-[#040102]/90 border border-[#F7F3F4]/18 px-3 py-1.5 shrink-0">
                    {active.outcome}
                  </span>
                </div>
              </div>

              {/* Architectural Spec Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F3F4]/10">
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6D6064]">
                    Growth Stack
                  </p>
                  <p className="text-sm text-[#F7F3F4] font-medium mt-0.5">
                    {active.focus}
                  </p>
                </div>
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6D6064]">
                    Reporting Cadence
                  </p>
                  <p className="text-sm text-[#F7F3F4] font-medium mt-0.5">
                    {active.reporting}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
