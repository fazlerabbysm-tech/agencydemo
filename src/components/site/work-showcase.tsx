"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contractorProjects } from "@/data/portfolio";

export default function WorkShowcase() {
  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 border-b border-[#F7F3F4]/10"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#F7F3F4]/12">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
              03 / Selected Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[56px] tracking-[-0.035em] leading-[1.03] text-[#F7F3F4]">
              Proof Across{" "}
              <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
                Every Trade.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-sm text-[#A99DA0] max-w-xs leading-relaxed">
              Real contractor campaigns and 30+ remodeling SEO &amp; web builds
              led before founding Katella Digital.
            </p>
            <Link
              href="/portfolio"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F3F4] hover:text-[#FF5C7F] shrink-0 transition-colors"
            >
              <span>All Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetric 2-Column Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 pt-14">
          {contractorProjects.map((project, idx) => {
            const isOffset = idx % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                className={isOffset ? "md:mt-16" : ""}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group block focus:outline-none"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#F7F3F4]/12 bg-[#0A0507]">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/80 via-transparent to-transparent" />

                    {/* Top Left Trade Label */}
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F3F4] bg-[#040102]/85 border border-[#F7F3F4]/15 px-3 py-1">
                      {project.trade}
                    </span>

                    {/* Bottom Metric Stamp */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <span className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-white">
                        {project.headlineMetric}
                      </span>
                      <span className="h-9 w-9 border border-[#F7F3F4]/25 bg-[#040102]/75 group-hover:bg-[#D61B44] group-hover:border-[#D61B44] text-white flex items-center justify-center transition-colors shrink-0">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Clean Below-Image Caption */}
                  <div className="pt-5 space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#F7F3F4] group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6D6064] shrink-0">
                        {project.timeline}
                      </span>
                    </div>

                    <p className="text-sm text-[#A99DA0] leading-relaxed line-clamp-2">
                      {project.subtitle}
                    </p>

                    <p className="font-mono text-[11px] text-[#FF5C7F]/90 pt-1">
                      {project.services.join(" · ")}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile All Work Link */}
        <div className="mt-12 sm:hidden">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F7F3F4] border-b border-[#E81C49] pb-1"
          >
            <span>Explore Full Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
