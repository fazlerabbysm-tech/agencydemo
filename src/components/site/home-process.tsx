"use client";

import { motion } from "framer-motion";

const steps = [
  {
    no: "01",
    title: "100% Free Consultation",
    desc: "We audit your current website (or help you plan your new one), review local Google Maps rankings, and map out the fastest path to qualified remodeling leads — completely free.",
  },
  {
    no: "02",
    title: "Start with the Pilot ($1,000+)",
    desc: "Join our Growth Plan ($1,000 Pilot), Scale Plan ($1,600 Pilot with Ads), or Launch Plan ($1,250 if you need a new website). See our craft and real momentum firsthand with minimal risk.",
  },
  {
    no: "03",
    title: "Launch & Optimize Every Channel",
    desc: "We execute your SEO, Website Maintenance, Social Media Management, and optional Google & Meta Ads inside one coordinated monthly sprint tied to booked estimates.",
  },
  {
    no: "04",
    title: "1-Year Full Brand Partnership",
    desc: "Once you see how we work and love the results, we move into a 1-Year Partnership where our team owns 100% of your brand's marketing growth all year long.",
  },
];

export default function HomeProcess() {
  return (
    <section
      id="process"
      data-shape="orbit"
      data-ax="0.22"
      data-ay="0.50"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-3">
            How Our Partnership Works
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-4xl lg:text-[46px] text-white">
            From Free Consultation to 1-Year Brand Partner in 4 clear steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#FF5C7F]">
                    {step.no}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-white/10" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2.5 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
