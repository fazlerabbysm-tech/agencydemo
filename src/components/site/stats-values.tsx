"use client";

import { Globe, Rocket, Trophy, Users } from "lucide-react";

const metrics = [
  { icon: Users, value: "250+", label: "Brands" },
  { icon: Rocket, value: "500+", label: "Campaigns" },
  { icon: Trophy, value: "9+", label: "Years" },
  { icon: Globe, value: "Free", label: "Consultation" },
];

export default function StatsValues() {
  return (
    <section
      id="proof"
      data-shape="bars"
      data-ax="0.22"
      data-ay="0.52"
      className="py-4 sm:py-8"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Single Unified Horizontal 4-Metric Ribbon matching mockup */}
        <div className="kd-obsidian-card rounded-2xl border-white/14 px-2 py-4 sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className={`flex items-center justify-center gap-2.5 sm:gap-3 px-2 py-2.5 sm:py-1 ${
                    idx >= 2 ? "border-t sm:border-t-0 border-white/10" : ""
                  }`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#FF4D73] shrink-0 stroke-[1.75]" />
                  <div className="leading-tight">
                    <p className="font-display font-extrabold text-base sm:text-xl text-white tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[10.5px] sm:text-xs text-white/55">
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
