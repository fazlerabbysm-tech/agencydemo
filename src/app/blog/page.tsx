import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import BlogListClient from "@/components/site/blog-list-client";
import InlineContactForm from "@/components/site/inline-contact-form";
import { blogPosts } from "@/data/blog";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contractor Growth Blog — Roofing, Plumbing, Electrical, HVAC & Remodeling",
  description:
    "Playbooks on Web Development, Local SEO, PPC, Social Media, and 1 & 3-month reporting for roofers, plumbers, electricians, HVAC, and home remodeling contractors.",
  alternates: { canonical: "/blog" },
};

export default function BlogHubPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        <section className="pb-10 sm:pb-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">Blog</span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                Contractor Playbooks
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-neutral-950">
                Field-tested growth for remodeling &amp; trade pros
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Practical guides on Web Development, Local SEO, PPC, and Social
                Media for roofers, plumbers, electricians, HVAC teams, and
                remodelers — backed by 30+ projects led at a reputable Missouri agency.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <BlogListClient posts={blogPosts} />
          </div>
        </section>

        <section className="pt-4">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <InlineContactForm
              heading="Want these strategies applied to your business?"
              subheading="Tell us your trade and market — we'll map out a 1 & 3-month growth plan."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
