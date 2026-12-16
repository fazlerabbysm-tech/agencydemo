import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { CORE_SERVICES, type CoreServiceDetail } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "4 Core Marketing Services for Remodeling Contractors",
  description:
    "Explore our 4 core services for home remodeling contractors and service brands: SEO & Local Search, Website Design & Maintenance, Social Media Management, and Google & Social Media Ads.",
  alternates: { canonical: "/services" },
};

function ServiceHubMedia({ svc }: { svc: CoreServiceDetail }) {
  if (svc.slug === "paid-ads") {
    return (
      <div className="grid grid-cols-2 h-full w-full">
        <img
          src="/images/services/svc-google-ads.png"
          alt="Google Ads — Katella Digital"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <img
          src="/images/services/svc-meta-ads.png"
          alt="Meta Ads — Katella Digital"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 border-l border-white/10"
        />
      </div>
    );
  }
  return (
    <img
      src={svc.heroImage}
      alt={`${svc.name} — Katella Digital`}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function ServicesHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Minimal Hero */}
        <section className="pb-10 sm:pb-12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="max-w-3xl space-y-4">
              <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#FF2E55]">
                <span className="h-[2px] w-6 bg-[#EB0F38] inline-block" />
                4 Core Services
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-5xl lg:text-[62px] text-white">
                Focused marketing built for remodeling contractors
                <span className="text-[#FF2E55]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
                SEO, Website Design &amp; Maintenance, Social Media, and Paid
                Ads — engineered for booked jobs.
              </p>
            </div>
          </div>
        </section>

        {/* 4 Core Services 2x2 Grid */}
        <section className="py-6 sm:py-8">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
              {CORE_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={svc.path}
                  className="group kd-obsidian-card kd-obsidian-card-hover rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#050102]">
                      <ServiceHubMedia svc={svc} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050102] via-transparent to-black/25" />
                      <span className="absolute top-4 left-4 rounded-full bg-[#050102]/80 border border-white/18 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                        {svc.no} · Core Service
                      </span>
                      <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-[#050203] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <h2 className="font-display font-bold text-2xl text-white group-hover:text-[#FF2E55] transition-colors">
                        {svc.name}
                      </h2>
                      <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed">
                        {svc.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
                    <span>In: {svc.includedInPackages.join(" · ")}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white shrink-0 ml-2">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 text-[#FF2E55]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Clean Bottom CTA Strip */}
            <div className="mt-12 kd-obsidian-card rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E55]">
                  Packages &amp; Free Consultation
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Ready to bundle these into a monthly plan?
                </h2>
                <p className="text-sm text-white/65">
                  Start with our $1,000/mo Pilot or book a free 30-minute
                  strategy audit.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/packages"
                  className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <span>Compare Packages</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] hover:bg-white hover:text-[#050203] px-6 py-3.5 text-sm font-semibold text-white transition-all"
                >
                  <span>Book Free Call</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
