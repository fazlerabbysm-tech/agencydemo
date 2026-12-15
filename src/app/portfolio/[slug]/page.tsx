import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BarChart3, Check, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import {
  contractorProjects,
  getContractorProjectBySlug,
} from "@/data/portfolio";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return contractorProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getContractorProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.trade} Case Study`,
    description: project.subtitle,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getContractorProjectBySlug(slug);
  if (!project) notFound();

  const otherProjects = contractorProjects.filter((p) => p.slug !== slug);

  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20 space-y-14">
        {/* Hero */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-neutral-500"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <Link
                href="/portfolio"
                className="hover:text-neutral-950 transition-colors"
              >
                Portfolio
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold truncate">
                {project.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#D61B44]/10 border border-[#D61B44]/25 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D61B44]">
                    {project.trade}
                  </span>
                  <span className="font-mono text-xs text-neutral-500">
                    {project.timeline}
                  </span>
                </div>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[54px] text-neutral-950">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.services.map((svc) => (
                    <span
                      key={svc}
                      className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-700"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-white shadow-sm aspect-[16/11]">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <p className="font-display font-extrabold text-3xl text-[#D61B44] tabular-nums">
                  {m.value}
                </p>
                <p className="text-sm text-neutral-600 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge + Execution */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-3xl border border-neutral-200 bg-white p-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D61B44] font-semibold">
                The Challenge
              </p>
              <p className="text-base text-neutral-700 leading-relaxed">
                {project.challenge}
              </p>
              <div className="pt-4 border-t border-neutral-100 flex items-start gap-2.5 text-sm text-neutral-600">
                <BarChart3 className="h-4 w-4 text-[#D61B44] shrink-0 mt-0.5" />
                <span>{project.reportingSummary}</span>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-white p-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D61B44] font-semibold">
                What We Executed
              </p>
              <ul className="space-y-3">
                {project.execution.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed"
                  >
                    <Check className="h-4 w-4 text-[#D61B44] shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* More Projects */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-5">
            <h2 className="font-display font-bold text-2xl text-neutral-950">
              More contractor case studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/portfolio/${other.slug}`}
                  className="group kd-card rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#D61B44]">
                      {other.trade}
                    </p>
                    <p className="font-display font-bold text-lg text-neutral-950 group-hover:text-[#D61B44]">
                      {other.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-[#D61B44] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section>
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <InlineContactForm
              heading="Want similar results for your trade?"
              subheading="Book a free 30-minute consultation or start with our $1,000/mo Growth Pilot."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
