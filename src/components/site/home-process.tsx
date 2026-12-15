"use client";

const steps = [
  { num: "01", title: "Free Audit", sub: "30-min call & site review" },
  { num: "02", title: "$1,000 Pilot", sub: "Prove ROI before long contracts" },
  { num: "03", title: "Build & Launch", sub: "Web, SEO, PPC & Social live" },
  { num: "04", title: "1 & 3-Mo Reports", sub: "Clear calls, leads & ROI data" },
];

export default function HomeProcess() {
  return (
    <section id="process" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-2">
            How We Work
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
            4 simple steps to steady leads
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 space-y-2"
            >
              <span className="font-mono text-xs font-bold text-[#E81C49]">
                {s.num}
              </span>
              <h3 className="font-display font-bold text-xl text-white">
                {s.title}
              </h3>
              <p className="text-sm text-white/60">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
