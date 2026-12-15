"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Megaphone, Search, Share2 } from "lucide-react";

const SERVICES = [
  {
    slug: "website-maintenance",
    title: "Web Development",
    line: "Fast contractor sites built to turn clicks into calls.",
    icon: Globe,
    path: "/services/website-maintenance",
  },
  {
    slug: "seo",
    title: "Local & Organic SEO",
    line: "Rank #1 on Google Maps in your service cities.",
    icon: Search,
    path: "/services/seo",
  },
  {
    slug: "paid-ads",
    title: "PPC & Paid Ads",
    line: "High-intent Google & Meta leads on demand.",
    icon: Megaphone,
    path: "/services/paid-ads",
  },
  {
    slug: "social-media-management",
    title: "Social Media",
    line: "Showcase before-and-after jobs across every platform.",
    icon: Share2,
    path: "/services/social-media-management",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-2">
              4 Core Services
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
              Everything you need to win local jobs
            </h2>
          </div>

          <Link
            href="/services"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-white/75 hover:text-white transition-colors"
          >
            All Details
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link
                  href={svc.path}
                  className="group h-full rounded-2xl border border-white/10 hover:border-[#E81C49]/60 bg-white/[0.025] hover:bg-white/[0.05] p-6 flex flex-col justify-between gap-6 transition-all"
                >
                  <div className="space-y-4">
                    <div className="h-11 w-11 rounded-xl bg-[#E81C49]/15 border border-[#E81C49]/35 flex items-center justify-center text-[#FF5C7F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FF5C7F] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-white/60 mt-1.5 leading-relaxed">
                        {svc.line}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
