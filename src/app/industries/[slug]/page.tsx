import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { INDUSTRY_NODES } from "@/data/industries";

export function generateStaticParams() {
  return INDUSTRY_NODES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRY_NODES.find((n) => n.slug === slug);
  if (!industry) return {};
  return {
    title: `${industry.name} Marketing & Web Growth — Katella Digital`,
    description: `Dedicated SEO, Websites, Social Media & Paid Ads built for ${industry.name}. Full industry page coming soon.`,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRY_NODES.find((n) => n.slug === slug);
  if (!industry) notFound();

  return (
    <PageShell>
      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        <section className="pb-12">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F]">{industry.name}</span>
            </nav>

            <div className="kd-obsidian-card rounded-3xl p-8 sm:p-12 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5C7F]">
                Industry Focus · Coming Soon
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.04] text-3xl sm:text-5xl text-white">
                Growth systems for {industry.name}
                <span className="text-[#E81C49]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                We&apos;re putting together our dedicated {industry.shortLabel}{" "}
                playbook. In the meantime, explore our monthly packages starting
                at a <strong className="text-white">$1,000/mo Pilot</strong> or
                book a{" "}
                <strong className="text-white">100% Free Consultation</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] text-white px-6 py-3 text-sm font-semibold"
                >
                  <span>View Packages</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-white px-5 py-3 text-sm font-medium transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <InlineContactForm
              heading={`Free strategy call for ${industry.name}`}
              subheading="Tell us about your market and goals — we'll reply within 24 hours."
              ctaLabel="Book Free Consultation"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
