import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Check,
  MessageCircle,
} from "lucide-react";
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
    a: "Yes — 100% free with zero obligation. We review your website (or launch plan if you don't have one yet), local Google Maps visibility, competitors, and growth goals so you leave with an honest roadmap either way.",
  },
  {
    q: "How does the $1,000 Pilot Program and 1-Year Partnership work?",
    a: "If you already have a website, you can start with our Growth Plan Pilot starting at $1,000 (SEO, Website Maintenance & Social Media Management) or our Scale Plan starting at $1,600 (adding Google & Social Media Ads). Once you experience our execution and results, we move into a 1-Year Full Brand Marketing Partnership where we take complete responsibility for your brand's growth.",
  },
  {
    q: "What if I'm starting fresh and don't have a website yet?",
    a: "Our Launch Plan (starting at $1,250) is built specifically for remodeling contractors and new businesses without a website — we design & build your conversion website, set up local SEO & Google Business Profile, and launch your social presence.",
  },
  {
    q: "Do you only work with home remodeling contractors?",
    a: "Home remodeling contractors (kitchens, baths, ADUs, roofing, flooring, whole-home renovations) are our primary focus, and we also partner with ambitious service and commercial businesses across other industries.",
  },
  {
    q: "Can I choose a single service instead of a full package?",
    a: "Yes! Our Custom Plan lets you pick any individual service — SEO, Website Design & Maintenance, Social Media Management, or Google & Social Media Ads — tailored strictly to your goals.",
  },
];

export const metadata: Metadata = {
  title: "Free Strategy Consultation & Contact — Katella Digital",
  description:
    "Book a 100% free 30-minute marketing consultation with Katella Digital. Growth packages starting at $1,000 Pilot for home remodeling contractors and service businesses.",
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

      <div className="pt-28 sm:pt-32 lg:pt-40 pb-20">
        {/* 01 — Hero */}
        <section
          data-shape="rocket"
          data-ax="0.78"
          data-ay="0.46"
          className="pb-12 sm:pb-16"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F]">Free Consultation</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF5C7F]">
                100% Free Strategy Consultation
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[62px] text-white">
                Book your free consultation
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                Whether you&apos;re a home remodeling contractor ready to test
                our <strong className="text-white">$1,000 Pilot Program</strong>
                , launching your first website, or building a{" "}
                <strong className="text-white">Custom Plan</strong> — schedule
                your free 30-minute strategy call or message us below.
              </p>
            </div>
          </div>
        </section>

        {/* 02 — Form + Direct Contact Channels */}
        <section id="form" className="pb-14 sm:pb-16">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <InlineContactForm
                  heading="Tell us about your project"
                  subheading="Share your goals, budget range, and timeline — a senior strategist will reply within 24 hours."
                  ctaLabel="Send message"
                  showQualificationFields
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="kd-obsidian-card rounded-3xl p-6 sm:p-8 space-y-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73]">
                    Direct channels
                  </p>

                  <div className="space-y-3.5">
                    <a
                      href="#schedule"
                      className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 flex items-center justify-between gap-4 border-[#E81C49]/45"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="h-10 w-10 rounded-xl bg-[#E81C49]/20 border border-[#E81C49]/50 flex items-center justify-center text-[#FF4D73]">
                          <Calendar className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8CA4]">
                            Calendly · 30-Min Call
                          </p>
                          <p className="text-sm font-semibold text-white">
                            Schedule a Consultation
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#FF4D73]" />
                    </a>

                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 flex items-center justify-between gap-4 border-[#25D366]/35"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="h-10 w-10 rounded-xl bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                          <MessageCircle className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                            WhatsApp · Quick Quotes
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {siteConfig.phone}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#25D366]" />
                    </a>

                    <a
                      href={siteConfig.phoneHref}
                      className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="kd-icon-box h-10 w-10 rounded-xl flex items-center justify-center">
                          <Phone className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                            Phone
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {siteConfig.phone}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-white/50" />
                    </a>

                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="kd-icon-box h-10 w-10 rounded-xl flex items-center justify-center">
                          <Mail className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                            Email
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {siteConfig.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-white/50" />
                    </a>

                    <div className="kd-glass-tile rounded-2xl p-4 flex items-center gap-3.5">
                      <span className="kd-icon-box h-10 w-10 rounded-xl flex items-center justify-center shrink-0">
                        <Clock className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                          Business hours
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {siteConfig.hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What happens next */}
                <div className="kd-obsidian-card rounded-3xl p-6 sm:p-8 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73]">
                    What happens next
                  </p>
                  <ul className="space-y-3 text-sm text-white/75">
                    {[
                      "We review your website & market within 24 hours",
                      "30-minute strategy call with a senior growth lead",
                      "Clear scope, timeline & ROI roadmap — no hard sell",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 h-5 w-5 rounded-full bg-[#C71F42]/20 border border-[#C71F42]/45 flex items-center justify-center text-[#FF4D73] shrink-0">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02B — Direct Calendly Scheduling (Contact Page Only) */}
        <section id="schedule" className="pb-14 sm:pb-16 scroll-mt-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <CalendlyBooking />
          </div>
        </section>

        {/* 03 — Visit Us in Anaheim, Orange County */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="kd-obsidian-card rounded-3xl p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73] inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    Headquarters
                  </p>
                  <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
                    Visit us in Anaheim, Orange County.
                  </h2>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {siteConfig.address.street}, {siteConfig.address.city},{" "}
                    {siteConfig.address.region} {siteConfig.address.postalCode},{" "}
                    {siteConfig.address.country}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {siteConfig.serviceAreas.map((city) => (
                      <span
                        key={city}
                        className="kd-glass-tile rounded-full px-3 py-1 text-xs text-white/80"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden border border-white/15">
                    <img
                      src="/images/about-agency-office.webp"
                      alt="Katella Digital Anaheim California office"
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — Questions, Answered */}
        <section className="pt-12 sm:pt-16">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73]">
                  FAQ
                </p>
                <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
                  Questions, answered.
                </h2>
                <p className="text-sm text-white/65 leading-relaxed">
                  Straight answers on timelines, engagement models, and how we
                  work with teams across California and the US.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ContactFaq faqs={contactFaqs} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
