"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
    <section
      id="contact"
      data-shape="rocket"
      data-ax="0.76"
      data-ay="0.52"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="kd-keep-dark relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/16 bg-gradient-to-r from-[#070204] via-[#1b0309] to-[#4c0819] shadow-[0_24px_72px_rgba(0,0,0,0.62)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Visual Studio Accent Image */}
            <div className="md:col-span-5 relative aspect-[16/9] md:aspect-auto md:h-full min-h-[180px] overflow-hidden">
              <img
                src="/images/home-creativity-agency.webp"
                alt="Katella Digital growth partnership"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#160208]/40 to-[#1b0309]" />
            </div>

            {/* Right Clean Compact CTA Copy */}
            <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 space-y-4">
              <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-2xl sm:text-4xl text-white">
                Ready to grow
                <br />
                your business?
              </h2>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md">
                Let&apos;s turn your goals into booked jobs. Book your 100% free
                consultation or start with our $1,000/mo Pilot.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={openFreeConsult}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white px-6 py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-[0_10px_28px_rgba(214,27,68,0.42)]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-white/[0.05] hover:bg-white/[0.12] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  View Packages
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
