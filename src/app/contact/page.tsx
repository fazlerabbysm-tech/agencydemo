import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import CalendlyBooking from "@/components/site/calendly-booking";
import ContactFaq from "@/components/site/contact-faq";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  getBreadcrumbSchema,
  getFaqSchema,
} from "@/components/seo/json-ld";

const contactFaqs = [
  {
    q: "Is the initial strategy consultation really 100% free?",
    a: "Yes — 100% free with zero obligation. We review your website, local Google Maps visibility, competitors, and growth goals so you leave with an honest roadmap.",
  },
  {
    q: "How does the $1,000 Pilot Program and 1 & 3-Month Reporting work?",
    a: "If you already have a website, start with our Growth Pilot at $1,000/mo (Web Care, Local SEO & Social Media) or Scale at $2,500/mo (adding PPC & Paid Ads). You get clear monthly performance reports and a comprehensive 3-month ROI review.",
  },
  {
    q: "What if I'm starting fresh and don't have a website yet?",
    a: "Our Launch Plan ($1,250/mo) is built for contractors without a website — we design and build your conversion site, set up local SEO & Google Business Profile, and launch your social presence.",
  },
  {
    q: "What trades do you specialize in?",
    a: "We specialize in home remodeling and home service contractors — roofers, plumbers, electricians, HVAC, and kitchen/bath remodelers — backed by 30+ remodeling SEO & web dev projects led at a reputable Missouri agency.",
  },
  {
    q: "Can I choose a single service instead of a full package?",
    a: "Yes. Our Custom Plan lets you select Web Development, Local SEO, PPC & Paid Ads, or Social Media Management individually.",
  },
];

export const metadata: Metadata = {
  title: "Free Strategy Consultation & Contact — Katella Digital",
  description:
    "Book a 100% free 30-minute consultation with Katella Digital. Growth packages starting at $1,000/mo Pilot for roofers, plumbers, electricians, HVAC & remodeling contractors.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free Consultation & Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={getFaqSchema(contactFaqs)} />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Hero */}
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
              <span className="text-[#D61B44] font-semibold">Contact</span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
                100% Free Strategy Consultation
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-neutral-950">
                Book your free consultation
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Schedule a 30-minute call on our calendar or send your project
                details below — we&apos;ll map out a clear 1 &amp; 3-month plan.
              </p>
            </div>
          </div>
        </section>

        {/* Direct Contact Strip */}
        <section className="pb-10">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={siteConfig.phoneHref}
              className="kd-card rounded-2xl p-5 flex items-center gap-4"
            >
              <div className="h-10 w-10 rounded-xl bg-[#D61B44]/10 text-[#D61B44] flex items-center justify-center shrink-0">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Call Direct
                </p>
                <p className="font-semibold text-sm text-neutral-950">
                  {siteConfig.phone}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="kd-card rounded-2xl p-5 flex items-center gap-4"
            >
              <div className="h-10 w-10 rounded-xl bg-[#D61B44]/10 text-[#D61B44] flex items-center justify-center shrink-0">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Email
                </p>
                <p className="font-semibold text-sm text-neutral-950">
                  {siteConfig.email}
                </p>
              </div>
            </a>

            <div className="kd-card rounded-2xl p-5 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-[#D61B44]/10 text-[#D61B44] flex items-center justify-center shrink-0">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Track Record
                </p>
                <p className="font-semibold text-sm text-neutral-950">
                  30+ Projects · Missouri Agency PM
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Calendly Booking */}
        <section className="pb-12">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <CalendlyBooking />
          </div>
        </section>

        {/* Contact Form */}
        <section className="pb-16">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <InlineContactForm
              showQualificationFields
              heading="Or send us a message"
              subheading="Tell us your trade, market, and goals — we'll reply within 24 hours."
              ctaLabel="Send Message"
            />
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                FAQ
              </p>
              <h2 className="font-display font-extrabold text-3xl text-neutral-950">
                Common questions
              </h2>
            </div>
            <ContactFaq faqs={contactFaqs} />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
