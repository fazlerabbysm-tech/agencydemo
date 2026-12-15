import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import PackagesSection from "@/components/site/packages-section";
import InlineContactForm from "@/components/site/inline-contact-form";
import { CORE_SERVICES } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title:
    "Contractor Services & Packages — Web Dev, SEO, PPC & Social Media",
  description:
    "Web Development, Local SEO, PPC & Paid Ads, and Social Media Management for roofers, plumbers, electricians, HVAC, and home remodeling contractors — with clear 1 & 3-month reporting and 30+ remodeling projects led at 99Creatives (Missouri).",
  alternates: { canonical: "/services" },
};

export default function ServicesHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services & Packages", path: "/services" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        {/* Hero */}
        <section
          data-shape="target"
          data-ax="0.80"
          data-ay="0.46"
          className="pb-6 sm:pb-10"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="max-w-3xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
                Roofers · Plumbers · Electricians · HVAC · Remodelers
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[62px] text-white text-balance">
                4 core growth services built for remodeling &amp; trade pros
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/72 leading-relaxed max-w-2xl">
                Web Development, Local &amp; Organic SEO, PPC &amp; Paid Ads,
                and Social Media Management — backed by{" "}
                <strong className="text-white">
                  30+ remodeling projects led at 99Creatives (Missouri)
                </strong>
                ,{" "}
                <strong className="text-white">
                  clear monthly &amp; 3-month reporting
                </strong>
                , and a{" "}
                <strong className="text-white">
                  100% Free Strategy Consultation
                </strong>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 3 Packages + Custom Plan + Free Consultation */}
        <PackagesSection compactHeading />

        {/* Only 4 Core Services Grid */}
        <section
          data-shape="spark"
          data-ax="0.22"
          data-ay="0.52"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="kd-obsidian-card rounded-3xl p-6 sm:p-10 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F] mb-2">
                    4 Focused Capabilities
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    Our 4 Core Services
                  </h2>
                </div>
                <p className="text-sm text-white/65 max-w-md">
                  Included inside our Growth, Scale, and Launch packages — or
                  available individually through our Custom Plan.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CORE_SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={svc.path}
                    className="group kd-glass-tile kd-obsidian-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#060204]">
                        <img
                          src={svc.heroImage}
                          alt={`${svc.name} — Katella Digital`}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#040102]/85 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full bg-[#050203]/80 border border-white/18 px-3 py-0.5 font-mono text-[10px] text-[#FF5C7F]">
                          {svc.no} · CORE SERVICE
                        </span>
                        <span className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="p-6 space-y-3">
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FF5C7F] transition-colors">
                          {svc.name}
                        </h3>
                        <p className="text-sm text-white/68 leading-relaxed">
                          {svc.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {svc.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/75"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                      <span>
                        In: {svc.includedInPackages.join(" · ")}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-white shrink-0 ml-2">
                        View details{" "}
                        <ArrowRight className="h-3.5 w-3.5 text-[#FF5C7F]" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Free Consultation Inline Contact Form */}
        <section
          data-shape="rocket"
          data-ax="0.78"
          data-ay="0.50"
          className="pt-8"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
                  100% Free Consultation
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                  Let&apos;s pick the right package for your business.
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  Tell us whether you already have a website or you&apos;re
                  starting fresh — we&apos;ll review your market and respond
                  within 24 hours with a clear plan and free consultation slot.
                </p>
              </div>
              <div className="lg:col-span-7">
                <InlineContactForm
                  defaultService="Free 30-Min Strategy Consultation"
                  heading="Request Your Free Consultation"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
