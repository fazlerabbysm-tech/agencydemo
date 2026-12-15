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
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="rounded-3xl bg-[#0B090A] text-white p-8 sm:p-14 text-center space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-3xl sm:text-5xl text-white">
            Ready for more booked jobs?
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto">
            Book a free 30-minute audit or start with our $1,000/mo pilot.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={openFreeConsult}
              className="inline-flex items-center gap-2 rounded-full bg-[#D61B44] hover:bg-[#b91539] text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-all cursor-pointer"
            >
              <span>Book Free Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] px-6 py-3.5 text-sm sm:text-base font-medium text-white transition-colors"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
