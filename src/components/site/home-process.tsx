"use client";

import { motion } from "framer-motion";

const steps = [
  {
    no: "01",
    title: "Free Consultation",
    desc: "30-minute audit of your market & goals — 100% free.",
  },
  {
    no: "02",
    title: "Start with the Pilot",
    desc: "Launch from $1,000 to see real execution & lead flow first.",
  },
  {
    no: "03",
    title: "1-Year Brand Partner",
    desc: "We take full ownership of your brand's marketing all year.",
  },
];

export default function HomeProcess() {
  return (
    <section
      id="process"
      data-shape="orbit"
      data-ax="0.22"
      data-ay="0.50"
      className="py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="mb-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-2">
            How It Works
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-4xl text-white">
            Zero risk. Clear path to scale.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#FF5C7F]">
                  {step.no}
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <h3 className="font-display font-bold text-xl text-white tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mt-1.5">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
