"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/packages";

export default function Services() {
  return (
    <section
      id="services"
      data-shape="spark"
      data-ax="0.78"
      data-ay="0.52"
      className="py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
        {/* Clean Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-2">
              4 Core Services
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-4xl text-white">
              Everything you need. Nothing you don&apos;t.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.18em] text-white/75 hover:text-white transition-colors shrink-0"
          >
            All Details <ArrowUpRight className="h-4 w-4 text-[#FF5C7F]" />
          </Link>
        </div>

        {/* Sleek 4-Card Visual Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_SERVICES.map((svc, idx) => (
            <motion.div
              key={svc.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <Link
                href={svc.path}
                className="group kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#060204]">
                  <img
                    src={svc.heroImage}
                    alt={`${svc.name} — Katella Digital`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040102] via-[#040102]/25 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#050203]/80 border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#FF5C7F]">
                    {svc.no}
                  </span>
                  <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FF5C7F] transition-colors">
                      {svc.shortTitle}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">
                      {svc.shortDesc}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
