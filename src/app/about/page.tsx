import type { Metadata } from "next";
import Link from "next/link";
import { Award, BarChart3, ChevronRight, Compass, Handshake, ShieldCheck } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import FinalCTA from "@/components/site/final-cta";
import { FOUNDER_CREDIBILITY } from "@/data/packages";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "About Katella Digital — Contractor Growth & Missouri Agency Pedigree",
  description:
    "Led by a former Project Manager at a reputable Missouri agency with 30+ home remodeling SEO & web dev projects delivered. Serving roofers, plumbers, electricians, HVAC, and remodelers.",
  alternates: { canonical: "/about" },
};

const stats = [
  { value: "30+", label: "Remodeling projects led at a reputable Missouri agency" },
  { value: "4", label: "Core contractor services" },
  { value: "1 & 3 Mo", label: "Clear reporting cadence" },
  { value: "$1,000", label: "Low-risk monthly pilot" },
];

const values = [
  {
    icon: Award,
    title: "Battle-Tested in Remodeling",
    desc: "Our founder led 30+ remodeling SEO & web dev builds as Project Manager at a reputable Missouri agency before launching Katella Digital.",
  },
  {
    icon: BarChart3,
    title: "1 & 3-Month Reporting",
    desc: "Every month you see calls, form leads, and rankings. Every 3 months we review ROI and next-quarter growth targets.",
  },
  {
    icon: Compass,
    title: "Built for Local Trades",
    desc: "We speak roofer, plumber, electrician, HVAC, and remodeling — no generic vanity metrics or bloated jargon.",
  },
  {
    icon: Handshake,
    title: "Low-Risk $1,000 Pilot",
    desc: "Prove our execution in a monthly pilot before committing to a long-term partnership.",
  },
  {
    icon: ShieldCheck,
    title: "You Own Everything",
    desc: "Your domain, website code, Google Business Profile, and ad accounts stay 100% yours from day one.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-16 space-y-16">
        {/* Hero */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-neutral-500"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">About Us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                  About Katella Digital
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-neutral-950">
                  Experienced contractor marketing — without the agency fluff
                  <span className="text-[#D61B44]">.</span>
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                  We help roofers, plumbers, electricians, HVAC teams, and home
                  remodelers book more local jobs through Web Development, Local
                  SEO, PPC, and Social Media.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#0B090A] text-white p-7 space-y-3 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF5C7F]">
                  Project Manager · {FOUNDER_CREDIBILITY.agency} · {FOUNDER_CREDIBILITY.location}
                </p>
                <h2 className="font-display font-bold text-xl text-white">
                  {FOUNDER_CREDIBILITY.headline}
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  {FOUNDER_CREDIBILITY.summary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center shadow-xs">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-950 tabular-nums">
                    {s.value}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-neutral-950">
              How we work with contractors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-3"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#D61B44]/10 text-[#D61B44] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-neutral-950">
                      {v.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <FinalCTA />
      </div>
    </PageShell>
  );
}
