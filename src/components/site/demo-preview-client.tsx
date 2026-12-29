"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import type { WebDemoTemplate } from "@/data/web-demos";

type ViewportMode = "desktop" | "tablet" | "mobile";

export default function DemoPreviewClient({ demo }: { demo: WebDemoTemplate }) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const frameWidth =
    viewport === "mobile"
      ? "w-[390px] max-w-full"
      : viewport === "tablet"
        ? "w-[768px] max-w-full"
        : "w-full";

  return (
    <div className="min-h-screen flex flex-col bg-[#050102] text-white">
      {/* Top Preview Bar */}
      <header className="sticky top-0 z-50 h-16 border-b border-white/15 bg-[#0a0205]/95 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/services/website-maintenance"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.14] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to Web Dev</span>
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EB0F38]/20 border border-[#FF5C7F]/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF8CA4] shrink-0">
                {demo.trade}
              </span>
              <h1 className="font-display font-bold text-sm sm:text-base text-white truncate">
                {demo.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Device Viewport Switcher */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1">
          {(
            [
              { id: "desktop", icon: Monitor, label: "Desktop" },
              { id: "tablet", icon: Tablet, label: "Tablet" },
              { id: "mobile", icon: Smartphone, label: "Mobile" },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = viewport === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewport(item.id)}
                title={item.label}
                aria-label={`${item.label} preview`}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#EB0F38] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`/demos/${demo.slug}/index.html`}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#FF5C7F]" />
            <span className="hidden sm:inline">Direct Preview</span>
          </a>

          <Link
            href="/contact"
            className="kd-cta-glow inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white"
          >
            <span>Build This Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Responsive Iframe Stage */}
      <main className="flex-1 flex justify-center bg-[#080204] p-0 sm:p-4">
        <div
          className={`${frameWidth} h-[calc(100vh-4rem)] sm:h-[calc(100vh-6rem)] transition-all duration-300 bg-white sm:rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)] border border-white/15`}
        >
          <iframe
            src={`/demos/${demo.slug}/index.html`}
            title={`${demo.title} Live Preview`}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </main>
    </div>
  );
}
