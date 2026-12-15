import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { contractorProjects } from "@/data/portfolio";
import { FOUNDER_CREDIBILITY } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title:
    "Contractor Portfolio — Roofing, HVAC, Plumbing, Electrical & Remodeling",
  description:
    "Explore contractor websites, Local SEO, PPC, and Social Media results — backed by 30+ remodeling SEO & web dev projects managed by our founder at a reputable Missouri agency.",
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

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero */}
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">Portfolio</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                  Contractor &amp; Remodeling Portfolio
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-neutral-950">
                  Built for roofers, plumbers, electricians, HVAC &amp;
                  remodelers<span className="text-[#D61B44]">.</span>
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                  See how our Web Development, Local SEO, PPC, and Social Media
                  systems drive tracked calls with{" "}
                  <strong className="text-neutral-950">
                    Monthly &amp; 3-Month Reporting
                  </strong>
                  .
                </p>
              </div>

              {/* High-Contrast Obsidian 99Creatives Authority Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-[#0B090A] text-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.12)] space-y-3">
                  <div className="flex items-center gap-2 text-[#FF5C7F]">
                    <Award className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold">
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
        <section className="pb-16">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contractorProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="group kd-card rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                      <img
                        src={project.heroImage}
                        alt={`${project.title} — ${project.trade}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white/95 border border-neutral-200 px-3 py-1 text-[11px] font-semibold text-neutral-900 shadow-xs">
                        {project.trade}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <p className="font-display font-bold text-sm text-[#D61B44]">
                        {project.headlineMetric}
                      </p>
                      <h2 className="font-display font-bold text-2xl text-neutral-950 group-hover:text-[#D61B44] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-600 group-hover:text-[#D61B44]">
                    <span>{project.services.join(" · ")}</span>
                    <span className="inline-flex items-center gap-1">
                      Case study <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Form */}
        <section className="pt-4">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <InlineContactForm
              heading="Ready to build results like these?"
              subheading="Book a free consultation or start with our $1,000/mo Growth Pilot."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
