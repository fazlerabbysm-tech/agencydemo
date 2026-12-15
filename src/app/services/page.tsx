import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import PackagesSection from "@/components/site/packages-section";
import InlineContactForm from "@/components/site/inline-contact-form";
import { CORE_SERVICES } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contractor Services & Packages — Web Dev, SEO, PPC & Social Media",
  description:
    "Web Development, Local SEO, PPC & Paid Ads, and Social Media Management for roofers, plumbers, electricians, HVAC, and home remodeling contractors — with clear 1 & 3-month reporting and 30+ remodeling projects led at a reputable Missouri agency.",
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

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero */}
        <section className="pb-6 sm:pb-10">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">Services</span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                Roofers · Plumbers · Electricians · HVAC · Remodelers
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-neutral-950">
                4 core growth services built for trade &amp; remodeling pros
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Web Development, Local SEO, PPC &amp; Paid Ads, and Social Media
                Management — backed by{" "}
                <strong className="text-neutral-950">
                  30+ remodeling projects led at a reputable Missouri agency
                </strong>{" "}
                and clear{" "}
                <strong className="text-neutral-950">
                  1 &amp; 3-month reporting
                </strong>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 4 Core Services Grid */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={svc.path}
                  className="group kd-card rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
                      <img
                        src={svc.heroImage}
                        alt={`${svc.name} — Katella Digital`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white/95 border border-neutral-200 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D61B44]">
                        {svc.no} · {svc.shortTitle}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <h2 className="font-display font-bold text-2xl text-neutral-950 group-hover:text-[#D61B44] transition-colors">
                        {svc.name}
                      </h2>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {svc.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-700 group-hover:text-[#D61B44]">
                    <span>{svc.tags.slice(0, 3).join(" · ")}</span>
                    <span className="inline-flex items-center gap-1">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <PackagesSection compactHeading />

        <section className="pt-8">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <InlineContactForm
              heading="Need a custom contractor growth plan?"
              subheading="Tell us your trade and market — get a 100% free audit within 24 hours."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
