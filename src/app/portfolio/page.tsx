import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { contractorProjects } from "@/data/portfolio";
import { FOUNDER_CREDIBILITY } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contractor Portfolio — Roofing, HVAC, Plumbing, Electrical & Remodeling",
  description:
    "Explore contractor websites, Local SEO, PPC, and Social Media results — backed by 30+ remodeling SEO & web dev projects managed by our founder at 99Creatives in Missouri.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        {/* Hero */}
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F]">Portfolio</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF5C7F]">
                  Contractor &amp; Remodeling Portfolio
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[62px] text-white">
                  Built for roofers, plumbers, electricians, HVAC &amp; remodelers
                  <span className="text-[#D61B44]">.</span>
                </h1>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                  See how our Web Development, Local SEO, PPC, and Social Media
                  systems generate tracked homeowner calls with clear{" "}
                  <strong className="text-white">
                    Monthly &amp; 3-Month Reporting
                  </strong>
                  .
                </p>
              </div>

              {/* 99Creatives Missouri Authority Card */}
              <div className="lg:col-span-5">
                <div className="kd-obsidian-card rounded-3xl p-6 sm:p-7 border-[#FF5C7F]/35 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#FF8CA4]">
                    <Award className="h-5 w-5 shrink-0" />
                    <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold">
                      Agency Pedigree · {FOUNDER_CREDIBILITY.location}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-white leading-snug">
                    {FOUNDER_CREDIBILITY.headline}
                  </h2>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {FOUNDER_CREDIBILITY.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Cards Grid */}
        <section className="pb-16 sm:pb-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {contractorProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="group kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#060204]">
                      <img
                        src={project.heroImage}
                        alt={`${project.title} — ${project.trade}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/90 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-[#050203]/85 border border-white/18 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF8CA4]">
                        {project.trade}
                      </span>
                      <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-emerald-300">
                          {project.headlineMetric}
                        </span>
                        <span className="font-mono text-xs text-white/50">
                          {project.timeline}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-2xl text-white group-hover:text-[#FF5C7F] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {project.subtitle}
                      </p>

                      <div className="grid grid-cols-3 gap-3 pt-2">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                          >
                            <p className="font-display font-extrabold text-lg text-white">
                              {m.value}
                            </p>
                            <p className="text-[11px] text-white/55 mt-0.5 leading-snug">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span>{project.services.join(" · ")}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      Read Case Study{" "}
                      <ArrowRight className="h-3.5 w-3.5 text-[#FF5C7F]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Free Consultation Form */}
        <section className="pt-4">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5C7F]">
                  Free Contractor Consultation
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  Want results like these for your contracting business?
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  Tell us your trade and service area — we&apos;ll send you a
                  free audit and 3-month growth roadmap within 24 hours.
                </p>
              </div>
              <div className="lg:col-span-7">
                <InlineContactForm
                  defaultService="Free 30-Min Strategy Consultation"
                  heading="Request Your Free Contractor Audit"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
