"use client";

import { motion } from "framer-motion";
import { FOUNDER_CREDIBILITY } from "@/data/packages";

const OPERATING_STAGES = [
  {
    step: "01",
    cadence: "Day 01 · Free Audit",
    title: "Market Audit & Roadmap",
    summary:
      "We benchmark your website, Google Maps 3-Pack rankings, and local competitors — then hand you a clear 90-day plan on a free 30-min call.",
    deliverable: "Local Map Gap + Estimate Funnel Plan",
  },
  {
    step: "02",
    cadence: "Month 01 · 30-Day Report",
    title: "Launch & First Scorecard",
    summary:
      "Your site, Google Business Profile, tracking numbers, and campaigns go live fast. At Day 30, you receive a plain-English report on calls, forms, and rankings.",
    deliverable: "1-Month Calls, Forms & Ranking Report",
  },
  {
    step: "03",
    cadence: "Month 03 · 90-Day Review",
    title: "ROI Proof & 1-Year Scale",
    summary:
      "At Day 90, we review cost-per-booked-job, double down on your highest-margin trade pages, and transition proven Pilot clients into a 1-Year Partnership.",
    deliverable: "3-Month ROI Audit & Scaling Roadmap",
  },
] as const;

export default function HomeProcess() {
  return (
    <section
      id="reporting"
      className="relative py-24 sm:py-32 border-b border-[#F7F3F4]/10 bg-[#060204]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Top Row — Headline + Founder Authority Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 border-b border-[#F7F3F4]/12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
              04 / Reporting &amp; Pedigree
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[56px] tracking-[-0.035em] leading-[1.03] text-[#F7F3F4]">
              Transparent 1 &amp; 3-Month{" "}
              <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
                Accountability.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 border-l-2 border-[#D61B44] pl-6 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5C7F]">
              Battle-Tested Leadership · {FOUNDER_CREDIBILITY.agency} (
              {FOUNDER_CREDIBILITY.location})
            </p>
            <p className="text-sm sm:text-[15px] text-[#F7F3F4]/85 leading-relaxed">
              Previously Project Manager at{" "}
              <span className="text-white font-semibold">99Creatives</span> in
              Missouri, overseeing{" "}
              <span className="text-white font-semibold">
                30+ home remodeling SEO &amp; web builds
              </span>
              . No junior handoffs. No vanity PDFs.
            </p>
          </div>
        </div>

        {/* 3-Stage Architectural Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#F7F3F4]/10 border-b border-[#F7F3F4]/10">
          {OPERATING_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
              className="py-10 lg:px-9 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display font-bold text-4xl tracking-[-0.04em] text-[#F7F3F4]/25">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5C7F] border border-[#D61B44]/35 px-2.5 py-1">
                    {stage.cadence}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F7F3F4]">
                  {stage.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#A99DA0] leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#F7F3F4]/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6D6064]">
                  You Receive
                </p>
                <p className="text-xs font-mono text-[#F7F3F4]/90 mt-1">
                  {stage.deliverable}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
