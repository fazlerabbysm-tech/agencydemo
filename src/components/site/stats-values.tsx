"use client";

import { motion } from "framer-motion";

const PROOF_METRICS = [
  {
    value: "30+",
    label: "Remodeling Projects Led",
    detail: "SEO & web delivery as PM at 99Creatives (Missouri)",
  },
  {
    value: "30 / 90",
    label: "Day Reporting Rhythm",
    detail: "Clear monthly & 3-month call, map & ROI scorecards",
  },
  {
    value: "4",
    label: "Integrated Disciplines",
    detail: "Web dev, local SEO, paid ads & social under one roof",
  },
  {
    value: "$0",
    label: "Free Strategy Audit",
    detail: "30-min market & competitor review before you spend a dime",
  },
] as const;

export default function StatsValues() {
  return (
    <section
      aria-label="Agency proof metrics"
      className="relative border-y border-[#F7F3F4]/12 bg-[#070305]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F3F4]/10">
          {PROOF_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="py-9 sm:py-11 sm:px-7 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-4"
            >
              <p className="font-display font-bold text-4xl sm:text-[46px] leading-none tracking-[-0.04em] text-[#F7F3F4]">
                {item.value}
              </p>
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5C7F]">
                  {item.label}
                </p>
                <p className="text-sm text-[#A99DA0] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
