"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { siteConfig, footerServiceLinks } from "@/lib/site-config";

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

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.31-1.65a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.06 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  const socialButtons = [
    {
      label: "Instagram",
      href:
        siteConfig.socials.find((s) => s.label === "Instagram")?.href || "#",
      icon: <Instagram className="h-4 w-4" />,
    },
    {
      label: "LinkedIn",
      href:
        siteConfig.socials.find((s) => s.label === "LinkedIn")?.href || "#",
      icon: <Linkedin className="h-4 w-4" />,
    },
    {
      label: "X",
      href: siteConfig.socials.find((s) => s.label === "X")?.href || "#",
      icon: <XIcon className="h-3.5 w-3.5" />,
    },
    {
      label: "Facebook",
      href:
        siteConfig.socials.find((s) => s.label === "Facebook")?.href || "#",
      icon: <Facebook className="h-4 w-4" />,
    },
    {
      label: "WhatsApp",
      href: siteConfig.whatsappUrl,
      icon: <WhatsAppIcon className="h-4 w-4" />,
    },
  ];

  return (
    <footer
      className={`kd-site-footer relative z-20 overflow-hidden bg-[#060000] text-white border-t border-white/10 ${className}`}
    >
      {/* Subtle Architectural Grid + Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_65%_55%_at_50%_90%,rgba(214,27,68,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 pt-14 sm:pt-16">
        {/* Top 4-Column Editorial Section ("Say hello." + Links) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Left: Say hello. + Social Squares */}
          <div className="lg:col-span-5 space-y-5">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-white/60">
              <span className="h-[2px] w-5 bg-[#E81C49] inline-block" />
              Have a project?
            </p>

            <h2 className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-5xl text-white">
              Say <span className="text-[#FF5C7F]">hello.</span>
            </h2>

            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Websites, SEO, social media or paid ads — a real strategist
              replies within 24 hours.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialButtons.map((item) => {
                const isPlaceholder = item.href === "#";
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isPlaceholder ? undefined : "_blank"}
                    rel={isPlaceholder ? undefined : "noopener noreferrer"}
                    onClick={(e) => {
                      if (isPlaceholder) e.preventDefault();
                    }}
                    aria-label={item.label}
                    className="h-10 w-10 border border-white/15 bg-white/[0.02] hover:border-[#FF5C7F]/60 hover:bg-[#D61B44]/15 text-white/70 hover:text-white flex items-center justify-center transition-colors"
                  >
                    {item.icon}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3 lg:col-start-6">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-white/55 mb-5">
              <span className="h-[2px] w-3.5 bg-[#E81C49] inline-block" />
              Services
            </p>
            <ul className="space-y-3">
              {footerServiceLinks.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link
                    prefetch={false}
                    href={item.href}
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Agency */}
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-white/55 mb-5">
              <span className="h-[2px] w-3.5 bg-[#E81C49] inline-block" />
              Agency
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                    prefetch={false}
                  href="/packages"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Packages
                </Link>
              </li>
              <li>
                <Link
                    prefetch={false}
                  href="/services"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                    prefetch={false}
                  href="/about"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                    prefetch={false}
                  href="/blog"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                    prefetch={false}
                  href="/partners"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Partner Program
                </Link>
              </li>
              <li>
                <Link
                    prefetch={false}
                  href="/contact"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-white/55 mb-5">
              <span className="h-[2px] w-3.5 bg-[#E81C49] inline-block" />
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Book 30-Min Call
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li className="text-sm text-white/50">
                {siteConfig.address.city}, {siteConfig.address.region}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Full-Width Brand Wordmark — each character pops on hover */}
      <div className="relative w-full px-2 sm:px-4 pt-6 sm:pt-8 pb-4 sm:pb-6 text-center select-none overflow-visible">
        <p className="font-display font-extrabold tracking-[-0.045em] leading-[1.3] whitespace-nowrap text-[11.8vw]">
          <span className="sr-only">{siteConfig.name}.</span>
          {"Katella Digital".split("").map((char, i) =>
            char === " " ? (
              <span key={i} aria-hidden="true" className="inline-block w-[0.22em]" />
            ) : (
              <span
                key={i}
                aria-hidden="true"
                className="inline-block leading-[1.3] py-[0.12em] cursor-default bg-gradient-to-b from-[#FF6B8A] via-[#E81C49] to-[#B0163A] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(232,28,73,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[0.1em] hover:scale-[1.12] hover:from-[#FFC2CF] hover:via-[#FF5C7F] hover:to-[#E81C49] hover:drop-shadow-[0_0_36px_rgba(255,92,127,0.6)]"
              >
                {char}
              </span>
            )
          )}
          <span
            aria-hidden="true"
            className="inline-block leading-[1.3] py-[0.12em] cursor-default text-white drop-shadow-[0_0_22px_rgba(255,255,255,0.85)] animate-[pulse_1.4s_ease-in-out_infinite] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[0.1em] hover:scale-[1.3]"
          >
            .
          </span>
        </p>
      </div>

      {/* Bottom Minimal Copyright Bar */}
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        <div className="border-t border-white/10 py-7 flex items-center justify-center font-mono text-xs sm:text-sm tracking-[0.16em] uppercase text-white/55">
          <p className="text-center">
            © {year} KATELLA DIGITAL — ANAHEIM, CALIFORNIA
          </p>
        </div>
      </div>
    </footer>
  );
}
