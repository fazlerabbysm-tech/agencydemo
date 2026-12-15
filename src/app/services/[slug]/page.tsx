import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import ContactFaq from "@/components/site/contact-faq";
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

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero */}
        <section className="pb-12">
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
                href="/services"
                className="hover:text-neutral-950 transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">{service.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                  {service.eyebrow}
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[56px] text-neutral-950">
                  {service.headline}
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                  {service.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.includedInPackages.map((pkg) => (
                    <span
                      key={pkg}
                      className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-700"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-white shadow-sm aspect-[16/11]">
                  <img
                    src={service.heroImage}
                    alt={service.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="pb-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.metrics.map((m) => (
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
          </div>
        </section>

        {/* Deliverables */}
        <section className="pb-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold mb-1.5">
                What&apos;s Included
              </p>
              <h2 className="font-display font-extrabold text-3xl text-neutral-950">
                Built for measurable contractor ROI
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#D61B44]">
                    <Check className="h-4 w-4 shrink-0" />
                    <h3 className="font-display font-bold text-lg text-neutral-950">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="pb-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-neutral-950">
              How we execute &amp; report (1 &amp; 3-Month Cadence)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.process.map((p) => (
                <div
                  key={p.step}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-2"
                >
                  <span className="font-mono text-xs font-bold text-[#D61B44]">
                    {p.step}
                  </span>
                  <h3 className="font-display font-bold text-lg text-neutral-950">
                    {p.title}
                  </h3>
                  <p className="text-sm text-neutral-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="pb-14">
            <div className="mx-auto max-w-[1000px] px-5 sm:px-8 space-y-6">
              <h2 className="font-display font-extrabold text-3xl text-neutral-950 text-center">
                Frequently asked questions
              </h2>
              <ContactFaq faqs={service.faqs} />
            </div>
          </section>
        )}

        {/* Other Services */}
        <section className="pb-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-5">
            <h2 className="font-display font-bold text-2xl text-neutral-950">
              Explore our other core services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="group kd-card rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-display font-bold text-lg text-neutral-950 group-hover:text-[#D61B44]">
                      {other.name}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-1">
                      {other.shortDesc}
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
              defaultService={service.name}
              heading={`Start ${service.name} for your business`}
              subheading="Book a free 30-minute consultation or start with our $1,000/mo Growth Pilot."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
