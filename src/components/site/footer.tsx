"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Youtube,
} from "lucide-react";
import {
  siteConfig,
  footerAgencyLinks,
  footerServiceLinks,
} from "@/lib/site-config";
import BrandLogo from "@/components/site/brand-logo";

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

function renderSocialIcon(label: string) {
  switch (label) {
    case "Facebook":
      return <Facebook className="h-4 w-4" />;
    case "Instagram":
      return <Instagram className="h-4 w-4" />;
    case "LinkedIn":
      return <Linkedin className="h-4 w-4" />;
    case "X":
      return <XIcon className="h-3.5 w-3.5" />;
    case "YouTube":
      return <Youtube className="h-4 w-4" />;
    default:
      return null;
  }
}

export default function Footer({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(
    null
  );
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const opts: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Los_Angeles",
      };
      setTime(now.toLocaleTimeString("en-GB", opts));
    };
    update();
    const t = setInterval(update, 1000 * 30);
    return () => clearInterval(t);
  }, []);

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
            ? "You're already subscribed. Thanks for staying with us!"
            : "You're subscribed! Thanks for joining."
        );
        setNewsletterEmail("");
      } else {
        setSubscribeError(data.error || "Please enter a valid email address.");
      }
    } catch {
      setSubscribeError("Unable to subscribe right now. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer
      className={`kd-site-footer relative z-20 bg-[#060000] text-white border-t border-white/10 ${className}`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10 pt-16 md:pt-20 pb-10">
        {/* Top 4-column grid matching reference architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Brand + summary + socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <BrandLogo size="lg" forceDarkSurface />
            </Link>

            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              Growth marketing partner for home remodeling contractors and
              service businesses — SEO, Website Design &amp; Maintenance, Social
              Media, and Paid Ads starting with a $1,000 Pilot &amp; Free
              Consultation.
            </p>

            {/* Social icon row */}
            <div className="flex items-center gap-2.5 pt-1">
              {siteConfig.socials.map((social) => {
                const isPlaceholder = social.href === "#";
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isPlaceholder ? undefined : "_blank"}
                    rel={isPlaceholder ? undefined : "noopener noreferrer"}
                    onClick={(e) => {
                      if (isPlaceholder) e.preventDefault();
                    }}
                    aria-label={social.label}
                    className="h-9 w-9 rounded-full border border-white/12 bg-white/[0.03] flex items-center justify-center text-white/70 hover:text-white hover:border-[#C71F42] hover:bg-[#C71F42]/20 transition-colors"
                  >
                    {renderSocialIcon(social.label)}
                  </a>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-2.5 text-white/60 font-mono text-[11px] tracking-[0.16em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C71F42]" />
              <span>Anaheim, CA · {time || "--:--"} PST</span>
            </div>
          </div>

          {/* Column 2: Agency */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/45 mb-5">
              Agency
            </h3>
            <ul className="space-y-3">
              {footerAgencyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/45 mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & Office Details */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/45 mb-5">
              Newsletter
            </h3>
            <p className="text-sm text-white/65 leading-relaxed mb-4">
              Ideas, SEO insights, and growth playbooks from the agency. No spam
              — promise.
            </p>
            {subscribedMessage ? (
              <div className="rounded-xl border border-[#C71F42]/40 bg-[#C71F42]/12 px-4 py-3 text-sm text-white flex items-center gap-2">
                <Check className="h-4 w-4 text-[#FF4D73] shrink-0" />
                <span>{subscribedMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1 focus-within:border-[#C71F42] transition-colors">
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
                    aria-label="Email address for newsletter"
                    className="w-full bg-transparent px-3.5 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    aria-label="Subscribe to newsletter"
                    className="h-9 w-9 shrink-0 rounded-full bg-[#C71F42] hover:bg-[#DF254C] disabled:opacity-60 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {subscribing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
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

            <div className="mt-5 text-xs text-white/60 space-y-1.5">
              <p className="text-white/80 font-medium">
                {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.region} {siteConfig.address.postalCode},{" "}
                {siteConfig.address.country}
              </p>
              <p>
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
          </div>
        </div>

        {/* Bottom Copyright + Regional Service Areas */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} — Full-Service
            Digital Marketing Agency
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] text-white/45">
            {siteConfig.serviceAreas.join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
