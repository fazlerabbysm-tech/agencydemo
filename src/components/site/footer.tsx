"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2 } from "lucide-react";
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
            ? "Already subscribed!"
            : "Subscribed! Thanks for joining."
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
      className={`kd-site-footer relative z-20 bg-[#050203] text-white border-t border-white/10 ${className}`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo size="lg" forceDarkSurface />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Web dev, local SEO, PPC &amp; social media for roofers, plumbers,
              electricians, HVAC &amp; remodelers — backed by 30+ projects led
              at 99Creatives (Missouri).
            </p>
            <p className="text-xs text-white/50">
              <a
                href={siteConfig.phoneHref}
                className="hover:text-white transition-colors"
              >
                {siteConfig.phone}
              </a>
              {" · "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-white transition-colors"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          {/* Agency */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/45 mb-4">
              Agency
            </h3>
            <ul className="space-y-2.5">
              {footerAgencyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/45 mb-4">
              4 Core Services
            </h3>
            <ul className="space-y-2.5">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/45">
              Contractor Playbooks
            </h3>
            <p className="text-sm text-white/60">
              Monthly SEO &amp; lead-gen notes. Zero spam.
            </p>
            {subscribedMessage ? (
              <div className="rounded-xl border border-[#E81C49]/40 bg-[#E81C49]/10 px-4 py-2.5 text-sm text-white flex items-center gap-2">
                <Check className="h-4 w-4 text-[#FF5C7F]" />
                <span>{subscribedMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-1.5">
                <div className="flex items-center rounded-full border border-white/12 bg-white/[0.03] p-1 focus-within:border-[#E81C49] transition-colors">
                  <input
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
                    className="w-full bg-transparent px-3.5 py-1.5 text-sm text-white placeholder:text-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    aria-label="Subscribe"
                    className="h-8 w-8 shrink-0 rounded-full bg-[#E81C49] hover:bg-[#ff2857] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {subscribing ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {subscribeError && (
                  <p className="text-xs text-[#FF8CA4] pl-2">
                    {subscribeError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Roofers · Plumbers · Electricians · HVAC · Remodelers</p>
        </div>
      </div>
    </footer>
  );
}
