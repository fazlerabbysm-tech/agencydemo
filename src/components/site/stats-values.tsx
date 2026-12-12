"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "9+ yrs", label: "Growth & digital craft" },
  { value: "250+", label: "Brands & contractors served" },
  { value: "3.8x", label: "Booked jobs with paid funnels" },
  { value: "4.9★", label: "Client satisfaction score" },
];

export default function StatsValues() {
  return (
    <section
      id="proof"
      data-shape="bars"
      data-ax="0.22"
      data-ay="0.52"
      className="py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[124px]"
            >
              <p className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] tracking-tight tabular-nums text-white">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-white/55 mt-3">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
