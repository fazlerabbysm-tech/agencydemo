"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Layers } from "lucide-react";

export interface ServiceOptionGroup {
  group: string;
  options: string[];
}

export const contactServiceGroups: ServiceOptionGroup[] = [
  {
    group: "Growth Packages & Free Consultation",
    options: [
      "Launch Plan — $1,250/mo (No Website Yet)",
      "Growth Plan — $1,000/mo Pilot (Have Website)",
      "Scale Plan — $2,500/mo (Growth + Paid Ads)",
      "Custom Plan — Pick Individual Services",
      "Free 30-Min Strategy Consultation",
    ],
  },
  {
    group: "4 Core Individual Services",
    options: [
      "Local & Organic SEO",
      "Web Development & Care",
      "Social Media Management",
      "PPC & Paid Ads",
    ],
  },
];

interface ServiceSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function ServiceSelect({
  value,
  onChange,
  placeholder = "Choose a service...",
}: ServiceSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all cursor-pointer border ${
          open
            ? "bg-white border-[#D61B44] ring-2 ring-[#D61B44]/15"
            : "bg-neutral-50 border-neutral-200 hover:border-neutral-300"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Layers
            className={`h-4 w-4 shrink-0 ${
              value || open ? "text-[#D61B44]" : "text-neutral-400"
            }`}
          />
          <span
            className={`truncate ${
              value ? "text-neutral-950 font-medium" : "text-neutral-400"
            }`}
          >
            {value || placeholder}
          </span>
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#D61B44]" : "text-neutral-400"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            role="listbox"
            className="absolute left-0 right-0 mt-2 z-50 rounded-2xl border border-neutral-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] overflow-hidden"
          >
            <div className="max-h-64 overflow-y-auto p-2 space-y-2.5">
              {contactServiceGroups.map((grp) => (
                <div key={grp.group}>
                  <p className="px-3 pt-1.5 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D61B44] font-semibold">
                    {grp.group}
                  </p>
                  <div className="space-y-0.5">
                    {grp.options.map((opt) => {
                      const selected = value === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            onChange(opt);
                            setOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                            selected
                              ? "bg-[#D61B44]/10 text-[#D61B44] font-semibold"
                              : "text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50"
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {selected && (
                            <Check className="h-3.5 w-3.5 text-[#D61B44] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
