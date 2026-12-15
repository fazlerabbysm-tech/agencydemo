"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contractorProjects } from "@/data/portfolio";

export default function WorkShowcase() {
  const leadProject = contractorProjects[0];
  const secondaryProjects = contractorProjects.slice(1, 3);

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-[#0B090A] text-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F] font-semibold mb-2">
              30+ Remodeling &amp; Trade Projects
            </p>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
              Selected Contractor Results
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 hover:text-white transition-colors shrink-0"
          >
            View All Case Studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Featured Full-Width Case Study */}
        {leadProject && (
          <Link
            href={`/portfolio/${leadProject.slug}`}
            className="group rounded-3xl border border-white/12 bg-[#141012] overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#D61B44]/60 transition-colors"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src={leadProject.heroImage}
                alt={leadProject.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#D61B44]/20 border border-[#D61B44]/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF8CA4]">
                  {leadProject.trade} · {leadProject.timeline}
                </span>
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#FF5C7F]">
                  {leadProject.headlineMetric}
                </p>
                <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#FF5C7F] transition-colors">
                  {leadProject.title}
                </h3>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {leadProject.subtitle}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-semibold text-white/70 group-hover:text-white">
                <span>{leadProject.services.join(" · ")}</span>
                <span className="inline-flex items-center gap-1 text-[#FF5C7F]">
                  Read Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* 2-Column Secondary Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group rounded-3xl border border-white/12 bg-[#141012] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#D61B44]/60 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    {project.trade}
                  </span>
                  <span className="font-display font-bold text-sm text-[#FF5C7F]">
                    {project.headlineMetric}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#FF5C7F] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-white/60 group-hover:text-white">
                <span>{project.services.join(" · ")}</span>
                <ArrowRight className="h-4 w-4 text-[#FF5C7F]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
