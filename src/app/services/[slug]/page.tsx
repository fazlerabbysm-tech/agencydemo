import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import FinalCTA from "@/components/site/final-cta";
import EditorialFaq from "@/components/site/editorial-faq";
import ServiceExpertiseShowcase from "@/components/site/service-expertise-showcase";
import WebDemosShowcase from "@/components/site/web-demos-showcase";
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

const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  seo: {
    title: "Best Contractor SEO & Local Search in Orange County, California",
    description:
      "Top proven SEO & Google Maps agency for contractors in Orange County, California. Rank #1 locally and capture high-intent homeowner calls every week.",
  },
  "website-development": {
    title: "Best Contractor Web Design & Maintenance in Orange County, CA",
    description:
      "Top conversion-focused contractor websites & maintenance in Orange County, California. Fast, proven sites built to turn local homeowners into booked calls.",
  },
  "social-media-management": {
    title: "Best Contractor Social Media Marketing in Orange County, CA",
    description:
      "Top social media management for contractors in Orange County, California. Proven project showcases & reels that build trust and win local homeowner leads.",
  },
  "paid-ads": {
    title: "Best Contractor Google & Social Ads in Orange County, California",
    description:
      "Top proven Google & Meta Ads for contractors in Orange County, California. High-intent campaigns engineered to deliver qualified local homeowner leads.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getCoreServiceBySlug(slug);
  if (!service) return {};

  const seo = SERVICE_SEO[slug] ?? {
    title: `Best Contractor ${service.name} in Orange County, CA`.slice(0, 75),
    description: service.summary.slice(0, 165),
  };

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: service.path },
    openGraph: {
      title: seo.title,
      description: seo.description,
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
                <div className="kd-brand-glass rounded-3xl overflow-hidden p-1.5 shadow-[0_24px_70px_rgba(150,8,36,0.28)]">
                  <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden">
                    <ServiceDetailHeroMedia service={service} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160206]/80 via-transparent to-transparent" />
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
                  className="kd-brand-glass kd-obsidian-card-hover relative rounded-2xl p-6 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-[#FF2E55]/80 via-[#FF8CA4]/40 to-transparent"
                  />
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/75 mt-2 leading-relaxed">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms, Tech Stack Icons & Deep Expertise */}
        <ServiceExpertiseShowcase slug={service.slug} />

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
                  className="kd-brand-glass kd-obsidian-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[#EB0F38]/25 border border-[#FF5C7F]/60 flex items-center justify-center text-white shadow-[0_0_14px_rgba(235,15,56,0.35)]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {del.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed mt-1.5">
                        {del.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {service.slug === "website-development" && <WebDemosShowcase />}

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
                  className="kd-brand-glass kd-obsidian-card-hover rounded-2xl p-6 space-y-3"
                >
                  <span className="inline-flex items-center rounded-full border border-[#FF5C7F]/40 bg-[#EB0F38]/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FF8CA4]">
                    STEP {st.step}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">
                    {st.title}
                  </h3>
                  <p className="text-sm text-white/72 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <EditorialFaq
          eyebrow="( FAQ ) — SERVICE QUESTIONS"
          rightNote="STILL CURIOUS? REACH OUT ANYTIME."
          faqs={service.faqs}
        />

        {/* Other Core Services (With Images + Brand Glass) */}
        <section className="py-8 sm:py-10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Explore Our Other Core Services
              </h2>
              <Link
                href="/packages"
                className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF5C7F] hover:text-white transition-colors shrink-0"
              >
                See All Packages →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="group kd-brand-glass kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#120206]">
                      <ServiceDetailHeroMedia service={other} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#190309] via-transparent to-black/25" />
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#050102]/75 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] text-[#FF8CA4]">
                        {other.no}
                      </span>
                      <span className="absolute top-3.5 right-3.5 h-8 w-8 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#FF8CA4] transition-colors">
                        {other.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed mt-2 line-clamp-2">
                        {other.shortDesc}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </div>
    </PageShell>
  );
}
