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
      className="py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="kd-keep-dark relative rounded-3xl overflow-hidden border border-white/18 bg-gradient-to-r from-[#070204] via-[#1b0309] to-[#4c0819] shadow-[0_28px_84px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Visual Studio Accent Image */}
            <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:h-full min-h-[240px] lg:min-h-[340px] overflow-hidden">
              <img
                src="/images/home-creativity-agency.webp"
                alt="Katella Digital growth partnership"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#160208]/40 to-[#1b0309]" />
            </div>

            {/* Right Bold CTA Copy */}
            <div className="md:col-span-7 p-8 sm:p-12 lg:p-16 space-y-5">
              <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.04] text-3xl sm:text-5xl lg:text-[54px] text-white">
                Ready to grow
                <br />
                your business?
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-lg">
                Let&apos;s turn your goals into booked jobs. Book your 100% free
                consultation or start with our $1,000/mo Pilot.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={openFreeConsult}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E81C49] to-[#C7163E] hover:from-[#ff2958] hover:to-[#d91a45] text-white px-8 py-4 text-sm sm:text-base font-bold transition-all cursor-pointer shadow-[0_12px_32px_rgba(214,27,68,0.45)]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/24 bg-white/[0.06] hover:bg-white/[0.14] px-6 py-4 text-sm sm:text-base font-semibold text-white transition-colors"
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
