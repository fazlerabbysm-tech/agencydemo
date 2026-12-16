"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Loader2 } from "lucide-react";
import {
  siteConfig,
  footerAgencyLinks,
  footerServiceLinks,
} from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

export default function Footer({ className = "" }: { className?: string }) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(
    null
  );
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newsletterEmail.trim();
    if (!clean || subscribing) return;
    setSubscribing(true);
    setSubscribeError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: clean,
          source: "footer-newsletter",
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        alreadySubscribed?: boolean;
        error?: string;
      };
      if (res.ok && data.success) {
        setSubscribedMessage(
          data.alreadySubscribed
            ? "Already subscribed."
            : "Subscribed — see you next month."
        );
        setNewsletterEmail("");
      } else {
        setSubscribeError(data.error || "Please enter a valid email.");
      }
    } catch {
      setSubscribeError("Unable to subscribe right now.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer
      className={`kd-site-footer relative z-20 bg-[#040102] text-[#F7F3F4] border-t border-[#F7F3F4]/12 ${className}`}
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Top Architectural Band */}
        <div className="py-12 md:py-16 border-b border-[#F7F3F4]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo size="lg" forceDarkSurface />
            </Link>
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F7F3F4]/90 leading-snug">
              Built for contractors who{" "}
              <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
                build for a living.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href={siteConfig.phoneHref}
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#A99DA0] hover:text-[#F7F3F4] transition-colors"
            >
              {siteConfig.phone}
            </a>
            <span aria-hidden="true" className="text-[#F7F3F4]/20">
              /
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#A99DA0] hover:text-[#F7F3F4] transition-colors"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F7F3F4]/20 hover:border-[#E81C49] hover:text-[#FF5C7F] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
            >
              <span>Free 30-Min Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Middle Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-14 border-b border-[#F7F3F4]/10">
          {/* Credibility & Address */}
          <div className="lg:col-span-4 space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6D6064]">
              Track Record
            </p>
            <p className="text-sm text-[#A99DA0] leading-relaxed max-w-sm">
              Web development, local SEO, PPC &amp; social media for roofers,
              plumbers, electricians, HVAC &amp; kitchen/bath remodelers. Led by
              a former 99Creatives (Missouri) Project Manager with 30+
              remodeling projects delivered.
            </p>
            <p className="font-mono text-[11px] text-[#6D6064]">
              {siteConfig.address.short} · {siteConfig.hours}
            </p>
          </div>

          {/* Agency Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#6D6064] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerAgencyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A99DA0] hover:text-[#F7F3F4] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#6D6064] mb-5">
              4 Core Services
            </h3>
            <ul className="space-y-3">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A99DA0] hover:text-[#F7F3F4] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#6D6064]">
              Monthly Field Notes
            </h3>
            <p className="text-sm text-[#A99DA0] leading-relaxed">
              One practical contractor SEO &amp; lead-gen note per month. Zero
              fluff.
            </p>
            {subscribedMessage ? (
              <div className="border border-[#D61B44]/50 bg-[#14070B] px-4 py-3 text-xs font-mono text-[#F7F3F4] flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FF5C7F]" />
                <span>{subscribedMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex items-stretch border border-[#F7F3F4]/15 bg-[#0A0507] focus-within:border-[#E81C49] transition-colors">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    disabled={subscribing}
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (subscribeError) setSubscribeError(null);
                    }}
                    placeholder="you@company.com"
                    aria-label="Email address"
                    className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#F7F3F4] placeholder:text-[#6D6064] focus:outline-none"
                  />
                  <button
                    id="footer-newsletter-submit"
                    type="submit"
                    disabled={subscribing}
                    aria-label="Subscribe"
                    className="px-4 shrink-0 bg-[#D61B44] hover:bg-[#E81C49] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {subscribing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {subscribeError && (
                  <p className="text-xs text-[#FF5C7F]">{subscribeError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Trade Ledger */}
        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#6D6064]">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.14em]">
            Roofers · Plumbers · Electricians · HVAC · Kitchen &amp; Bath
          </p>
        </div>
      </div>
    </footer>
  );
}
