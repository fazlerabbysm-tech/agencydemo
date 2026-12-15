"use client";

import { Globe, Rocket, Trophy, Users } from "lucide-react";

const metrics = [
  { icon: Trophy, value: "30+", label: "Remodeling Projects (99Creatives · MO)" },
  { icon: Rocket, value: "4", label: "Core Contractor Services" },
  { icon: Users, value: "1 & 3 Mo", label: "Clear Growth Reporting" },
  { icon: Globe, value: "Free", label: "Strategy Consultation" },
];

export default function StatsValues() {
  return (
    <section
      id="proof"
      data-shape="bars"
      data-ax="0.22"
      data-ay="0.52"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Spacious Horizontal 4-Metric Ribbon */}
        <div className="kd-obsidian-card rounded-3xl border-white/16 px-4 py-6 sm:px-8 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className={`flex items-center justify-center gap-3.5 sm:gap-4 px-3 py-4 sm:py-2 ${
                    idx >= 2 ? "border-t sm:border-t-0 border-white/10" : ""
                  }`}
                >
                  <Icon className="h-7 w-7 sm:h-9 sm:w-9 text-[#FF4D73] shrink-0 stroke-[1.75]" />
                  <div className="leading-tight">
                    <p className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                      {m.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
