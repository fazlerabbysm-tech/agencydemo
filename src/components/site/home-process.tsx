"use client";

import { motion } from "framer-motion";
import { BarChart3, Layers, Lightbulb, Search } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    sub: "Free Consult",
  },
  {
    icon: Lightbulb,
    title: "Plan",
    sub: "$1,000 Pilot",
  },
  {
    icon: Layers,
    title: "Create",
    sub: "Build & Launch",
  },
  {
    icon: BarChart3,
    title: "Grow",
    sub: "1-Yr Partner",
  },
];

export default function HomeProcess() {
  return (
    <section
      id="process"
      data-shape="orbit"
      data-ax="0.22"
      data-ay="0.50"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Header matching mockup */}
        <div className="mb-8 sm:mb-10">
          <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/65 mb-2">
            <span className="h-[2px] w-5 bg-[#D61B44] inline-block" />
            Our process
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-2xl sm:text-4xl text-white">
            From Idea to Impact
          </h2>
        </div>

        {/* 4 Connected Glowing Circular Icon Nodes */}
        <div className="relative">
          {/* Connecting Crimson Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-7 sm:top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#D61B44]/40 via-[#FF5C7F]/75 to-[#D61B44]/40"
          />

          <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-b from-[#6b0d22] via-[#2b050f] to-[#0a0205] border border-[#FF5C7F]/60 flex items-center justify-center text-white shadow-[0_0_24px_rgba(214,27,68,0.38)]">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <p className="font-display font-semibold text-xs sm:text-base text-white mt-3">
                    {step.title}
                  </p>
                  <p className="font-mono text-[10px] sm:text-xs text-white/50 mt-0.5">
                    {step.sub}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
