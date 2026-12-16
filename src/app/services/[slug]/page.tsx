import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { CORE_SERVICES, getCoreServiceBySlug } from "@/data/packages";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  getBreadcrumbSchema,
  getServiceSchema,
} from "@/components/seo/json-ld";

export function generateStaticParams() {
  return CORE_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getCoreServiceBySlug(slug);
  if (!service) return {};

  return {
    title: `${service.name} for Home Remodeling Contractors & Service Brands`,
    description: service.summary,
    alternates: { canonical: service.path },
    openGraph: {
      title: `${service.name} | ${siteConfig.name}`,
      description: service.summary,
      url: `${siteConfig.url}${service.path}`,
      type: "website",
    },
  };
}

export default async function CoreServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getCoreServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = CORE_SERVICES.filter((s) => s.slug !== service.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: service.path },
        ])}
      />
      <JsonLd
        data={getServiceSchema({
          name: service.name,
          description: service.summary,
          path: service.path,
        })}
      />
      <JsonLd data={faqSchema} />

      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        {/* Hero Section */}
        <section
          data-shape="growth-arrow"
          data-ax="0.78"
          data-ay="0.46"
          className="pb-14 sm:pb-18"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-white/55 mb-8"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/30" />
              <Link
                href="/services"
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/30" />
              <span className="text-white/90 font-medium">{service.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
                  {service.no} · {service.eyebrow}
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-white text-balance">
                  {service.headline}
                </h1>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                  {service.summary}
                </p>
                <p className="text-sm text-white/60 leading-relaxed max-w-2xl">
                  {service.contractorAngle}
                </p>

                {/* Included in Packages badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mr-1">
                    Available in:
                  </span>
                  {service.includedInPackages.map((pkg) => (
                    <Link
                      key={pkg}
                      href="/services#packages"
                      className="rounded-full border border-[#FF5C7F]/40 bg-[#D61B44]/15 hover:bg-[#D61B44]/28 px-3 py-1 text-xs font-semibold text-[#FFD0DA] transition-colors"
                    >
                      {pkg}
                    </Link>
                  ))}
                  <Link
                    href="/services#packages"
                    className="rounded-full border border-white/16 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1 text-xs font-medium text-white/80 transition-colors"
                  >
                    Custom Plan
                  </Link>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-white/92 text-[#050203] px-6 py-3.5 text-sm font-semibold transition-all shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/services#packages"
                    className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-[#060204]/70 hover:bg-white/[0.08] text-white px-6 py-3.5 text-sm font-medium transition-colors"
                  >
                    Compare Packages (From $1,000)
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="kd-obsidian-card rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.heroImage}
                      alt={`${service.name} — Katella Digital`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040102] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-6 bg-[#040102]/95 border-t border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>
                        Start with our $1,000 Pilot · 100% Free Consultation
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proof Metrics */}
        <section
          data-shape="bars"
          data-ax="0.22"
          data-ay="0.50"
          className="py-10 sm:py-12"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {service.metrics.map((m) => (
                <div
                  key={m.label}
                  className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/65 mt-2 leading-relaxed">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section
          data-shape="prism"
          data-ax="0.78"
          data-ay="0.50"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-2">
                What&apos;s Included
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Practical deliverables engineered for booked jobs.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.deliverables.map((del) => (
                <div
                  key={del.title}
                  className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#D61B44]/20 border border-[#FF5C7F]/45 flex items-center justify-center text-[#FF5C7F]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {del.title}
                      </h3>
                      <p className="text-sm text-white/68 leading-relaxed mt-1.5">
                        {del.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Execution Process */}
        <section
          data-shape="orbit"
          data-ax="0.22"
          data-ay="0.52"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F] mb-2">
                How We Execute
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                From Free Consultation to Pilot to 1-Year Partner.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((st) => (
                <div
                  key={st.step}
                  className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 space-y-3"
                >
                  <span className="font-mono text-xs text-[#FF5C7F]">
                    {st.step}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">
                    {st.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section
          data-shape="target"
          data-ax="0.78"
          data-ay="0.50"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
                Common Questions
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight pb-3">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {service.faqs.map((item) => (
                  <details
                    key={item.q}
                    className="group kd-obsidian-card rounded-2xl p-5 sm:p-6 cursor-pointer"
                  >
                    <summary className="flex items-center justify-between gap-4 font-display font-semibold text-base text-white">
                      <span>{item.q}</span>
                      <ChevronDown className="h-4 w-4 text-[#FF5C7F] shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="text-sm text-white/70 leading-relaxed pt-3 mt-3 border-t border-white/10">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Other Core Services */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display font-bold text-2xl text-white">
                Explore Our Other Core Services
              </h2>
              <Link
                href="/services#packages"
                className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF5C7F] hover:text-white transition-colors"
              >
                See All Packages →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="group kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-[#FF5C7F]">
                        {other.no}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white/45 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FF5C7F] transition-colors">
                      {other.name}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed mt-2 line-clamp-3">
                      {other.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Inline Free Consultation Form */}
        <section
          data-shape="rocket"
          data-ax="0.78"
          data-ay="0.50"
          className="pt-6"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
                  100% Free Consultation
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                  Ready to grow with {service.shortTitle}?
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  Start inside our $1,000 Pilot Program, bundle with our Scale
                  or Launch Plan, or request a Custom Plan tailored strictly to{" "}
                  {service.name}. Consultation is always 100% free.
                </p>
              </div>
              <div className="lg:col-span-7">
                <InlineContactForm
                  defaultService={service.name}
                  heading={`Free Consultation — ${service.shortTitle}`}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
