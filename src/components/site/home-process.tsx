"use client";

const steps = [
  { num: "01", title: "Free 30-Min Audit", sub: "Site, Maps & competitor review" },
  { num: "02", title: "$1,000/mo Pilot", sub: "Prove ROI before long contracts" },
  { num: "03", title: "Channels Live", sub: "Web, SEO, PPC & Social launched" },
  { num: "04", title: "1 & 3-Mo Reports", sub: "Clear calls, leads & ROI data" },
];

export default function HomeProcess() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-white border-t border-neutral-200">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-2">
            How It Works
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-neutral-950">
            From audit to steady booked jobs
          </h2>
        </div>

        {/* Connected Horizontal Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-neutral-200"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((s) => (
              <div key={s.num} className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B090A] text-white font-mono text-xs font-bold ring-4 ring-white">
                  {s.num}
                </div>
                <h3 className="font-display font-bold text-xl text-neutral-950">
                  {s.title}
                </h3>
                <p className="text-sm text-neutral-600">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
