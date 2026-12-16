"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={`kd-site-footer relative z-20 overflow-hidden bg-[#060000] text-white border-t border-white/10 ${className}`}
    >
      {/* Subtle ambient crimson glow behind wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_65%_55%_at_50%_90%,rgba(214,27,68,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 pt-14 sm:pt-16">
        {/* Top Centered Floating CTA Pill */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl rounded-2xl border border-white/12 bg-[#0d0407]/85 backdrop-blur-md px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FF6B8A] mb-1">
                Start Growing Today
              </p>
              <p className="font-display font-bold text-base sm:text-[17px] text-white tracking-tight">
                Book your free 30-minute strategy audit.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D61B44] to-[#FF4D73] hover:brightness-110 px-5 py-2.5 text-xs font-bold text-white shadow-[0_0_24px_rgba(232,28,73,0.45)] transition-all"
              >
                <span>Free Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white/90 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Massive Edge-to-Edge Brand Wordmark */}
        <div className="pt-10 sm:pt-12 pb-6 sm:pb-8 text-center select-none overflow-hidden">
          <p
            aria-label={siteConfig.name}
            className="font-display font-extrabold tracking-[-0.045em] leading-[0.88] whitespace-nowrap text-[clamp(2.75rem,11.8vw,10.75rem)] bg-gradient-to-b from-[#FF6B8A] via-[#E81C49] to-[#B0163A] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(232,28,73,0.28)]"
          >
            Katella Digital
            <span className="text-white drop-shadow-[0_0_22px_rgba(255,255,255,0.75)]">
              .
            </span>
          </p>
        </div>

        {/* Bottom Minimal Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-white/45">
          <p className="text-center md:text-left">
            © {year} KATELLA DIGITAL — ANAHEIM, CALIFORNIA
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-white/55"
          >
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/packages" className="hover:text-white transition-colors">
              Packages
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </nav>

          <p className="text-center md:text-right text-white/45">
            DRIVING GROWTH, ENGINEERED
          </p>
        </div>
      </div>
    </footer>
  );
}
