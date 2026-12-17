"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export interface EditorialFaqItem {
  q: string;
  a: string;
}

interface EditorialFaqProps {
  faqs: EditorialFaqItem[];
  id?: string;
  eyebrow?: string;
  rightNote?: string;
  compact?: boolean;
}

export default function EditorialFaq({
  faqs,
  id = "faq",
  eyebrow = "( FAQ ) — QUESTIONS",
  rightNote = "STILL CURIOUS? REACH OUT ANYTIME.",
  compact = false,
}: EditorialFaqProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const accordionList = (
    <div className="border-t border-b border-white/12 divide-y divide-white/12">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.q} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                <span className="font-mono text-xs text-[#FF5C7F]/75 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-[#FF8CA4] transition-colors leading-snug">
                  {faq.q}
                </span>
              </div>
              <span
                className={`h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  isOpen
                    ? "border-[#FF5C7F]/75 bg-[#EB0F38] text-white shadow-[0_0_16px_rgba(235,15,56,0.45)]"
                    : "border-white/15 bg-white/[0.03] text-white/70 group-hover:border-[#FF5C7F]/50 group-hover:text-white"
                }`}
              >
                <Plus
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </span>
            </button>

            {isOpen && (
              <div className="pl-8 sm:pl-11 pr-6 pt-3 text-sm sm:text-[15px] text-white/70 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  if (compact) {
    return (
      <div id={id} className="scroll-mt-28 pt-8 border-t border-white/10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
            {eyebrow}
          </p>
        </div>
        <h2 className="font-display font-extrabold tracking-[-0.035em] leading-[1.0] text-3xl sm:text-4xl">
          <span className="text-white">Frequent </span>
          <span className="bg-gradient-to-b from-[#FFC2CF] via-[#FF4D73] to-[#EB0F38] bg-clip-text text-transparent">
            questions.
          </span>
        </h2>
        {accordionList}
      </div>
    );
  }

  return (
    <section id={id} className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF5C7F]">
            {eyebrow}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 hidden sm:block">
            {rightNote}
          </p>
        </div>

        {/* 2-Column Editorial Split: Giant Heading Left + Numbered Divider List Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.96] text-5xl sm:text-6xl lg:text-[68px] xl:text-[78px]">
              <span className="block text-white">Frequent</span>
              <span className="block bg-gradient-to-b from-[#FFC2CF] via-[#FF4D73] to-[#EB0F38] bg-clip-text text-transparent">
                questions.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7">{accordionList}</div>
        </div>
      </div>
    </section>
  );
}
