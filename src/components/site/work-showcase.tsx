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
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-9 sm:mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-white/70 mb-3">
              <span className="h-[2px] w-6 bg-[#D61B44] inline-block" />
              Our work
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-[50px] text-white">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors shrink-0"
          >
            View All Work
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Larger Horizontal Swipe Carousel on Mobile / 3-Col Grid on Desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory pb-3 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuredWork.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="w-[84vw] sm:w-[54vw] md:w-auto shrink-0 snap-start"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group relative block rounded-3xl overflow-hidden border border-white/16 hover:border-[#FF5C7F]/60 bg-[#070204] aspect-[4/3] shadow-[0_18px_50px_rgba(0,0,0,0.52)] transition-all duration-300"
              >
                <img
                  src={project.heroImage}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/95 via-[#040102]/32 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/65 mt-1 truncate">
                      {project.industry}
                    </p>
                  </div>
                  <span className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full bg-[#D61B44] group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Subtle visual carousel dots on mobile */}
        <div
          aria-hidden="true"
          className="flex md:hidden items-center justify-center gap-2 mt-4"
        >
          <span className="h-2 w-5 rounded-full bg-[#D61B44]" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
      </div>
    </section>
  );
}
