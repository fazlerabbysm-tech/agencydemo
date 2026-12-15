"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contractorProjects } from "@/data/portfolio";

export default function WorkShowcase() {
  const featured = contractorProjects.slice(0, 3);

  return (
    <section id="portfolio" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-2">
              30+ Remodeling Projects · 99Creatives (MO)
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-neutral-950">
              Contractor Results
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-700 hover:text-[#D61B44] transition-colors shrink-0"
          >
            All Case Studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group kd-card block rounded-2xl overflow-hidden h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} — ${project.trade}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 border border-neutral-200 px-3 py-1 text-[11px] font-semibold text-neutral-900 shadow-xs">
                    {project.trade}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <p className="font-display font-bold text-sm text-[#D61B44]">
                    {project.headlineMetric}
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-950 group-hover:text-[#D61B44] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {project.services.join(" · ")}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
