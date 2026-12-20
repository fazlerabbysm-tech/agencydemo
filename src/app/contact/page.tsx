import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Free Contractor Marketing Consultation | Orange County, California",
  description:
    "Book a free consultation with a top contractor digital marketing agency in Orange County, California. Proven SEO & ad plans starting with a $1,000 pilot.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <div className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Minimal Hero */}
        <section className="pb-10 sm:pb-12">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-white/55 mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/35" />
              <span className="text-[#FF5C7F]">Contact</span>
            </nav>

            <div className="max-w-2xl space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#FF4D73]">
                Get in touch
              </p>
              <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[58px] text-white">
                Let&apos;s talk about your growth
                <span className="text-[#D61B44]">.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-relaxed">
                Send us a quick message below and our team will reply within 24
                hours.
              </p>
            </div>
          </div>
        </section>

        {/* Single Minimal Contact Form + Direct Channels */}
        <section id="form">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <InlineContactForm
                  heading="Send us a message"
                  subheading="Share your name, service interest, and a short note — we'll get right back to you."
                  ctaLabel="Send message"
                />
              </div>

              <div className="lg:col-span-5">
                <div className="kd-obsidian-card rounded-3xl p-6 sm:p-8 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D73]">
                    Direct channels
                  </p>

                  <div className="space-y-3">
                    <a
                      href={siteConfig.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kd-glass-tile kd-obsidian-card-hover rounded-2xl p-4 flex items-center justify-between gap-4 border-[#E81C49]/40"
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
                            WhatsApp
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {siteConfig.phone}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#25D366]" />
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
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                          Office address
                        </p>
                        <p className="text-sm font-semibold text-white">
                          1660 W Palm Ln, Anaheim, CA, United States
                        </p>
                      </div>
                    </div>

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

                    <div className="pt-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2.5">
                        Follow us
                      </p>
                      <div className="flex items-center gap-2.5">
                        {[
                          {
                            label: "Instagram",
                            href:
                              siteConfig.socials.find(
                                (s) => s.label === "Instagram"
                              )?.href || "#",
                            icon: <Instagram className="h-4 w-4" />,
                          },
                          {
                            label: "LinkedIn",
                            href:
                              siteConfig.socials.find(
                                (s) => s.label === "LinkedIn"
                              )?.href || "#",
                            icon: <Linkedin className="h-4 w-4" />,
                          },
                          {
                            label: "X",
                            href:
                              siteConfig.socials.find((s) => s.label === "X")
                                ?.href || "#",
                            icon: <XIcon className="h-3.5 w-3.5" />,
                          },
                          {
                            label: "Facebook",
                            href:
                              siteConfig.socials.find(
                                (s) => s.label === "Facebook"
                              )?.href || "#",
                            icon: <Facebook className="h-4 w-4" />,
                          },
                        ].map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.label}
                            className="h-10 w-10 border border-white/15 bg-white/[0.02] hover:border-[#FF5C7F]/60 hover:bg-[#D61B44]/15 text-white/70 hover:text-white flex items-center justify-center transition-colors"
                          >
                            {item.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
