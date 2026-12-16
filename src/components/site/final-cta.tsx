"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function FinalCTA() {
  const openModal = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", {
        detail: { service: "Free 30-Min Strategy Consultation" },
      })
    );
  };

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      {/* Subtle Architectural Crimson Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(214,27,68,0.18),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl space-y-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
            100% Free 30-Minute Strategy Consultation
          </p>

          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-[72px] tracking-[-0.04em] leading-[0.98] text-[#F7F3F4]">
            Ready to fill your{" "}
            <span className="kd-editorial-serif italic font-normal text-[#FF5C7F]">
              estimate calendar?
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#A99DA0] max-w-xl leading-relaxed">
            Book a 30-minute call. We’ll audit your local Google Maps rankings,
            website, and top competitors — and map your 1-month and 3-month
            growth plan with zero obligation.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-calendly-link"
              className="group inline-flex items-center gap-2.5 bg-[#D61B44] hover:bg-[#E81C49] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>Book Free Call on Calendly</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              id="cta-request-plan-btn"
              onClick={openModal}
              className="inline-flex items-center gap-2 border border-[#F7F3F4]/20 hover:border-[#F7F3F4]/50 text-[#F7F3F4] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>Request Custom Quote</span>
            </button>

            <Link
              href="/contact"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A99DA0] hover:text-[#F7F3F4] px-2 py-2 transition-colors"
            >
              Or Contact Page →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
