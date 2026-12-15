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
    title: "Launch",
    sub: "Web, SEO, PPC & Social",
  },
  {
    icon: BarChart3,
    title: "Report & Grow",
    sub: "1 & 3-Mo Reporting",
  },
];

export default function HomeProcess() {
  return (
    <section
      id="process"
      data-shape="orbit"
      data-ax="0.22"
      data-ay="0.50"
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="mb-10 sm:mb-14">
          <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
            <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
            Our process
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-[50px] text-white">
            From Idea to Impact
          </h2>
        </div>

        {/* 4 Large Connected Glowing Circular Icon Nodes */}
        <div className="relative">
          {/* Connecting Crimson Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-8 sm:top-11 lg:top-12 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#D61B44]/40 via-[#FF5C7F]/75 to-[#D61B44]/40"
          />

          <div className="relative z-10 grid grid-cols-4 gap-3 sm:gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="h-16 w-16 sm:h-22 sm:w-22 lg:h-24 lg:w-24 rounded-full bg-gradient-to-b from-[#6b0d22] via-[#2b050f] to-[#0a0205] border border-[#FF5C7F]/65 flex items-center justify-center text-white shadow-[0_0_32px_rgba(214,27,68,0.4)]">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
                  </div>
                  <p className="font-display font-bold text-sm sm:text-xl lg:text-2xl text-white mt-4">
                    {step.title}
                  </p>
                  <p className="font-mono text-[11px] sm:text-sm text-white/60 mt-1">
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
