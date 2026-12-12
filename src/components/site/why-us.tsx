"use client";

import { motion } from "framer-motion";
import { Hammer, ShieldCheck, TrendingUp } from "lucide-react";

const pillars = [
  {
    no: "01",
    icon: Hammer,
    title: "Built for Home Remodelers (and Service Brands)",
    desc: "We focus on kitchen, bath, ADU, roofing, and whole-home remodeling contractors — so we already know how homeowners search, compare portfolios, and book estimates. We bring the same clarity to other service industries too.",
  },
  {
    no: "02",
    icon: ShieldCheck,
    title: "Prove It First with Our $1,000 Pilot",
    desc: "Don't lock into a blind retainer. Start with our $1,000 Pilot Program to see our communication, speed, and real inquiry flow firsthand — then transition smoothly into a 1-Year Full Brand Marketing Partnership.",
  },
  {
    no: "03",
    icon: TrendingUp,
    title: "One Partner for Your Entire Brand",
    desc: "Instead of juggling separate SEO agencies, web freelancers, social managers, and ad buyers, our 4 core services work together inside one simple plan — freeing you to stay focused on running job sites and closing deals.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why"
      data-shape="target"
      data-ax="0.80"
      data-ay="0.52"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-3">
            Why Contractors Choose Katella Digital
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-3xl sm:text-4xl lg:text-[46px] text-white">
            Zero bloated menus. Just the 4 things that actually fill your calendar.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.no}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="kd-icon-box h-11 w-11 rounded-xl flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-white/35">
                      {item.no}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
