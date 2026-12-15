"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contractorProjects } from "@/data/portfolio";

export default function WorkShowcase() {
  const featured = contractorProjects.slice(0, 3);

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Proven Contractor Work · 30+ Projects at 99Creatives (MO)
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-[50px] text-white">
              Contractor Portfolio
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            View All Portfolio
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Visual Contractor Case Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#070204]">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} — ${project.trade}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/90 via-[#040102]/25 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#050203]/85 border border-white/18 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF8CA4]">
                    {project.trade}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-display font-bold text-sm text-emerald-300 mb-1">
                      {project.headlineMetric}
                    </p>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FF5C7F] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/65 mt-2 leading-relaxed line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span>{project.services.join(" · ")}</span>
                    <span className="h-8 w-8 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors shrink-0">
                      <ArrowRight className="h-4 w-4" />
                    </span>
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
