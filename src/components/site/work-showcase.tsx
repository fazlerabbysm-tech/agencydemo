"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioDetails } from "@/data/portfolio";

export default function WorkShowcase() {
  const featuredWork = portfolioDetails.slice(0, 3);

  return (
    <section
      id="work"
      data-shape="bolt"
      data-ax="0.22"
      data-ay="0.50"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Header matching mockup */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/65 mb-2">
              <span className="h-[2px] w-5 bg-[#D61B44] inline-block" />
              Our work
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-2xl sm:text-4xl text-white">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            View All Work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Horizontal Swipe Carousel on Mobile / 3-Col Grid on Desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuredWork.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="w-[78vw] sm:w-[46vw] md:w-auto shrink-0 snap-start"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden border border-white/14 hover:border-[#FF5C7F]/55 bg-[#070204] aspect-[4/3] shadow-[0_14px_40px_rgba(0,0,0,0.48)] transition-all duration-300"
              >
                <img
                  src={project.heroImage}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/95 via-[#040102]/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base sm:text-lg text-white leading-tight truncate">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-white/60 mt-0.5 truncate">
                      {project.industry}
                    </p>
                  </div>
                  <span className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Subtle visual carousel dots on mobile */}
        <div
          aria-hidden="true"
          className="flex md:hidden items-center justify-center gap-1.5 mt-3"
        >
          <span className="h-1.5 w-4 rounded-full bg-[#D61B44]" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
      </div>
    </section>
  );
}
