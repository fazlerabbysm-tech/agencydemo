"use client";

const metrics = [
  { value: "30+", label: "Remodeling Projects (99Creatives · MO)" },
  { value: "4", label: "Core Contractor Services" },
  { value: "1 & 3 Mo", label: "Transparent Reporting" },
  { value: "$0", label: "Free Strategy Call" },
];

export default function StatsValues() {
  return (
    <section id="proof" className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center shadow-xs">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="font-display font-extrabold text-2xl sm:text-4xl text-neutral-950 tabular-nums">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
