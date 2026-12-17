"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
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
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const delayMs = activeStep === 0 ? 3000 : 2000;
    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isInView, activeStep]);

  const progressPct = (activeStep / (steps.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="process"
      data-shape="orbit"
      data-ax="0.22"
      data-ay="0.50"
      className="py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10">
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
          {/* Base Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute top-8 sm:top-11 lg:top-12 left-[12.5%] right-[12.5%] h-[2px] bg-white/15"
          >
            {/* Active Crimson Progress Beam */}
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-[#D61B44] via-[#FF2E55] to-[#FF8CA4] shadow-[0_0_12px_rgba(255,46,85,0.75)]"
            />

            {/* Moving Glowing Orb traveling Left -> Right */}
            <motion.span
              animate={{ left: `${progressPct}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,46,85,0.95),0_0_34px_8px_rgba(235,15,56,0.75)]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-3 sm:gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;
              return (
                <div
                  key={step.title}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className="flex flex-col items-center text-center cursor-pointer"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.14 : 1,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative h-16 w-16 sm:h-22 sm:w-22 lg:h-24 lg:w-24 rounded-full flex items-center justify-center text-white transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-b from-[#a81133] via-[#4a0819] to-[#120308] border-2 border-[#FF8CA4] shadow-[0_0_48px_rgba(235,15,56,0.75),inset_0_0_18px_rgba(255,92,127,0.35)]"
                        : "bg-gradient-to-b from-[#6b0d22] via-[#2b050f] to-[#0a0205] border border-[#FF5C7F]/45 shadow-[0_0_24px_rgba(214,27,68,0.28)] opacity-80"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 rounded-full border border-[#FF2E55]/45 animate-ping [animation-duration:1.8s]"
                      />
                    )}
                    <motion.div
                      animate={{ scale: isActive ? 1.22 : 1 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Icon className="h-6 w-6 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    animate={{ scale: isActive ? 1.12 : 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 origin-top"
                  >
                    <p
                      className={`font-display font-bold text-sm sm:text-xl lg:text-2xl transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/75"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p
                      className={`font-mono text-[11px] sm:text-sm mt-1 transition-colors duration-300 ${
                        isActive ? "text-[#FF8CA4]" : "text-white/50"
                      }`}
                    >
                      {step.sub}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
