"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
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
      icon: <MessageCircle className="h-4 w-4" />,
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
                  href="/packages"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-white/75 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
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
        <p
          aria-label={`${siteConfig.name}.`}
          className="font-display font-extrabold tracking-[-0.045em] leading-[1.3] whitespace-nowrap text-[11.8vw]"
        >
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
