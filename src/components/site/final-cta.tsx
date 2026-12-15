"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  const openFreeConsult = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", {
        detail: { service: "Free 30-Min Strategy Consultation" },
      })
    );
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 md:px-12">
        <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#21050c] via-[#0b0305] to-[#060204] p-8 sm:p-14 text-center space-y-5">
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-5xl text-white">
            Ready for more booked jobs?
          </h2>
          <p className="text-sm sm:text-base text-white/65 max-w-md mx-auto">
            Book a free 30-minute audit or start with our $1,000/mo pilot.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={openFreeConsult}
              className="inline-flex items-center gap-2 rounded-full bg-[#E81C49] hover:bg-[#ff2857] text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-all cursor-pointer"
            >
              <span>Book Free Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-6 py-3.5 text-sm sm:text-base font-medium text-white transition-colors"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
