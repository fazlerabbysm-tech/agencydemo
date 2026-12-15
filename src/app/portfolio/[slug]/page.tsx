import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
} from "lucide-react";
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

      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 space-y-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <Link
                href="/portfolio"
                className="hover:text-white transition-colors"
              >
                Portfolio
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F] truncate">{project.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#FF5C7F]/45 bg-[#D61B44]/18 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFD0DA]">
                    {project.trade}
                  </span>
                  <span className="font-mono text-xs text-white/55">
                    {project.timeline}
                  </span>
                </div>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-white">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.services.map((svc) => (
                    <span
                      key={svc}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white/85"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="kd-obsidian-card rounded-3xl overflow-hidden">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} — ${project.trade}`}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* KPI Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="kd-obsidian-card rounded-2xl p-6 sm:p-7"
                >
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                    {m.value}
                  </p>
                  <p className="text-sm text-white/65 mt-2">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Challenge, Execution & Reporting */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
              <div className="lg:col-span-5 kd-obsidian-card rounded-3xl p-7 sm:p-8 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C7F]">
                  The Challenge
                </p>
                <p className="text-base text-white/75 leading-relaxed">
                  {project.challenge}
                </p>
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 inline-flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Monthly &amp; 3-Month Reporting
                  </p>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {project.reportingSummary}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 kd-obsidian-card rounded-3xl p-7 sm:p-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C7F]">
                  What We Executed
                </p>
                <ul className="space-y-4">
                  {project.execution.map((step) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-1 h-5 w-5 rounded-full bg-emerald-400/18 border border-emerald-400/45 flex items-center justify-center text-emerald-300 shrink-0">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="text-base text-white/80 leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* More Projects */}
            <div className="pt-8 space-y-5">
              <div className="flex items-center justify-between">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to All Portfolio
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C7F] hover:text-white transition-colors"
                >
                  View Monthly Packages <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/portfolio/${other.slug}`}
                    className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-5 space-y-2"
                  >
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                      {other.trade}
                    </p>
                    <h3 className="font-display font-bold text-lg text-white">
                      {other.title}
                    </h3>
                    <p className="text-xs text-emerald-300 font-semibold">
                      {other.headlineMetric}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Contact Form */}
            <div className="pt-6">
              <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C7F]">
                    Free Strategy Call
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    Ready to scale your contracting company?
                  </h2>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Start with a $1,000/mo Pilot or book a free consultation —
                    with clear monthly &amp; 3-month reporting.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <InlineContactForm
                    defaultService="Growth Plan — $1,000/mo Pilot (Have Website)"
                    heading="Book Your Free Contractor Consultation"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
