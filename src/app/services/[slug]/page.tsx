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
import {
  CORE_SERVICES,
  getCoreServiceBySlug,
  type CoreServiceDetail,
} from "@/data/packages";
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

function ServiceDetailHeroMedia({ service }: { service: CoreServiceDetail }) {
  if (service.slug === "paid-ads") {
    return (
      <div className="grid grid-cols-2 h-full w-full">
        <img
          src="/images/services/svc-google-ads.png"
          alt="Google Ads — Katella Digital"
          className="h-full w-full object-cover"
        />
        <img
          src="/images/services/svc-meta-ads.png"
          alt="Meta Ads — Katella Digital"
          className="h-full w-full object-cover border-l border-white/10"
        />
      </div>
    );
  }
  return (
    <img
      src={service.heroImage}
      alt={`${service.name} — Katella Digital`}
      className="h-full w-full object-cover"
    />
  );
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

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero Section */}
        <section className="pb-10 sm:pb-14">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-white/55 mb-7"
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
              <div className="lg:col-span-7 space-y-5">
                <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55]">
                  <span className="h-[2px] w-6 bg-[#EB0F38] inline-block" />
                  {service.no} · {service.eyebrow}
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-white text-balance">
                  {service.headline}
                </h1>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                  {service.summary}
                </p>

                {/* Included in Packages badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mr-1">
                    Included in:
                  </span>
                  {service.includedInPackages.map((pkg) => (
                    <Link
                      key={pkg}
                      href="/packages"
                      className="rounded-full border border-[#FF2E55]/40 bg-[#EB0F38]/15 hover:bg-[#EB0F38]/28 px-3 py-1 text-xs font-semibold text-[#FFD0DA] transition-colors"
                    >
                      {pkg}
                    </Link>
                  ))}
                  <Link
                    href="/packages"
                    className="rounded-full border border-white/18 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1 text-xs font-medium text-white/80 transition-colors"
                  >
                    Custom Plan
                  </Link>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/contact"
                    className="kd-cta-glow group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book Free Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] hover:bg-white hover:text-[#050203] text-white px-6 py-3.5 text-sm font-semibold transition-all"
                  >
                    Compare Packages
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="kd-obsidian-card rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ServiceDetailHeroMedia service={service} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050102] via-transparent to-transparent opacity-75" />
                  </div>
                  <div className="p-5 sm:p-6 bg-[#050102]/95 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>
                        Start with our $1,000 Pilot · 100% Free Consultation
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proof Metrics */}
        <section className="py-8 sm:py-10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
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
        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="max-w-2xl mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55] mb-2">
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
                  className="kd-obsidian-card kd-obsidian-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#EB0F38]/20 border border-[#FF2E55]/45 flex items-center justify-center text-[#FF2E55]">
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
        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="max-w-2xl mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55] mb-2">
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
                  <span className="font-mono text-xs font-bold text-[#FF2E55]">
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
        <section className="py-10 sm:py-12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55]">
                Common Questions
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight pb-2">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {service.faqs.map((item) => (
                  <details
                    key={item.q}
                    className="group kd-obsidian-card rounded-2xl p-5 sm:p-6 cursor-pointer"
                  >
                    <summary className="flex items-center justify-between gap-4 font-display font-semibold text-base text-white list-none">
                      <span>{item.q}</span>
                      <ChevronDown className="h-4 w-4 text-[#FF2E55] shrink-0 transition-transform group-open:rotate-180" />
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
        <section className="py-8 sm:py-10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display font-bold text-2xl text-white">
                Explore Our Other Core Services
              </h2>
              <Link
                href="/packages"
                className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF2E55] hover:text-white transition-colors"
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
                      <span className="font-mono text-xs text-[#FF2E55]">
                        {other.no}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white/45 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FF2E55] transition-colors">
                      {other.name}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed mt-2 line-clamp-2">
                      {other.shortDesc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Clean CTA Banner */}
        <section className="pt-6">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E55]">
                  100% Free Consultation
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Ready to grow with {service.shortTitle}?
                </h2>
                <p className="text-sm text-white/65">
                  Start inside our $1,000 Pilot Program or request a Custom Plan
                  tailored to {service.name}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <span>Book Free Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] hover:bg-white hover:text-[#050203] px-6 py-3.5 text-sm font-semibold text-white transition-all"
                >
                  <span>Compare Packages</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
