import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Handshake,
  Layers,
  Percent,
  Send,
  TrendingUp,
  Users,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contractor Referral & Partner Program | Orange County, California",
  description:
    "Refer contractors to a top Orange County, California digital marketing agency & earn up to 50% commission. Volume partners unlock long-term partnerships.",
  alternates: { canonical: "/partners" },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Send,
    title: "Introduce a Contractor",
    desc: "Submit a quick referral or connect us with a roofer, plumber, HVAC, electrician, or home remodeler.",
  },
  {
    step: "02",
    icon: Layers,
    title: "We Handle Strategy & Delivery",
    desc: "Our Orange County team runs the audit, closes the scope, and delivers SEO, websites, social, or ads.",
  },
  {
    step: "03",
    icon: Percent,
    title: "Earn Up to 50% Commission",
    desc: "Receive up to 50% payout based on the client's project scope — or step into a full partnership with volume.",
  },
];

const IDEAL_PARTNERS = [
  {
    icon: Briefcase,
    title: "Business & Trade Coaches",
    desc: "Help your contractor clients book more jobs with a proven marketing team.",
  },
  {
    icon: Users,
    title: "Freelancers & Developers",
    desc: "Refer SEO, Google Ads, or full-stack growth clients you don't service in-house.",
  },
  {
    icon: Award,
    title: "Suppliers & Distributors",
    desc: "Turn your contractor network into recurring referral income.",
  },
  {
    icon: TrendingUp,
    title: "B2B Connectors",
    desc: "Know home-service owners ready to scale? Monetize every warm intro.",
  },
];

export default function PartnersPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Partner Program", path: "/partners" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20 space-y-16 sm:space-y-20">
        {/* 01 — Hero */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F]">Partner Program</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73]">
                <span className="h-[2px] w-5 bg-[#E81C49] inline-block" />
                Referral &amp; Partnership Program
              </p>

              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-white">
                Refer Contractors.
                <br />
                Earn{" "}
                <span className="text-[#FF2E55]">Up to 50% Commission.</span>
              </h1>

              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                Connect us with home remodeling or trade contractors who need
                websites, SEO, social media, or paid ads. Earn up to{" "}
                <strong className="text-white">50% commission</strong> based on
                the client&apos;s project scope — and unlock a{" "}
                <strong className="text-white">
                  long-term strategic partnership
                </strong>{" "}
                when you refer multiple clients.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#apply"
                  className="kd-cta-glow group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <span>Become a Partner</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:border-[#FF5C7F]/60 hover:bg-white/[0.08] px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Client Packages</span>
                  <ArrowRight className="h-4 w-4 text-[#FF5C7F]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Two Clear Partner Tracks */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Track 1: Referral Partner */}
              <div className="kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-7 sm:p-9 space-y-6 border-[#FF5C7F]/45">
                <div className="flex items-center justify-between gap-3">
                  <span className="kd-icon-box h-12 w-12 rounded-2xl flex items-center justify-center">
                    <Percent className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#FF5C7F]/45 bg-[#E81C49]/15 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] font-bold text-[#FF8CA4]">
                    Track 01 · Referral Partner
                  </span>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    Up to 50% Commission
                  </h2>
                  <p className="text-sm text-white/65 mt-2 leading-relaxed">
                    Commission scales up to 50% depending on the referred
                    client&apos;s project scope, service mix, and package tier.
                  </p>
                </div>

                <ul className="space-y-3 pt-2 border-t border-white/10">
                  {[
                    "Earn up to 50% commission based on client project scope",
                    "Zero fulfillment work — our team handles sales, setup & delivery",
                    "Works across $1,000 Pilot, Launch, Scale & custom retainers",
                    "Fast, transparent payouts once the referred client activates",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FF4D73] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Track 2: Strategic Partnership */}
              <div className="kd-obsidian-card kd-obsidian-card-hover rounded-3xl p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="kd-icon-box h-12 w-12 rounded-2xl flex items-center justify-center">
                    <Handshake className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] font-bold text-white/80">
                    Track 02 · Strategic Partnership
                  </span>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    Long-Term Partnership
                  </h2>
                  <p className="text-sm text-white/65 mt-2 leading-relaxed">
                    Referring multiple clients consistently? We offer a
                    dedicated partnership structure with deeper revenue share.
                  </p>
                </div>

                <ul className="space-y-3 pt-2 border-t border-white/10">
                  {[
                    "Unlocked when you bring 3+ contractor clients or steady deal flow",
                    "Custom recurring revenue-share or white-label collaboration",
                    "Direct strategist access & priority campaign onboarding",
                    "Co-branded proposals & joint growth planning for your network",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#FF4D73] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — How It Works (3 Visual Steps) */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <div className="mb-8">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73] mb-2">
                <span className="h-[2px] w-5 bg-[#E81C49] inline-block" />
                Simple Process
              </p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
                How the Program Works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="kd-obsidian-card rounded-3xl p-6 sm:p-7 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="kd-icon-box h-11 w-11 rounded-xl flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#FF8CA4]">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04 — Who Can Partner */}
        <section>
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <div className="mb-8">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73] mb-2">
                <span className="h-[2px] w-5 bg-[#E81C49] inline-block" />
                Best Fit Partners
              </p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-4xl text-white">
                Who Earns Most With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {IDEAL_PARTNERS.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="kd-glass-tile rounded-2xl p-5 space-y-3"
                  >
                    <span className="kd-icon-box h-10 w-10 rounded-xl flex items-center justify-center">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display font-bold text-base text-white">
                      {p.title}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 05 — Apply / Submit Referral Form */}
        <section id="apply">
          <div className="mx-auto max-w-[820px] px-5 sm:px-8">
            <InlineContactForm
              heading="Apply or Submit a Referral"
              subheading="Tell us about yourself or the contractor you'd like to refer — our team will reply within 24 hours with commission & partnership details."
              ctaLabel="Submit Partner Inquiry"
              defaultService="Partner & Referral Program (Up to 50%)"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
