"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Minus } from "lucide-react";
import {
  GROWTH_PACKAGES,
  PACKAGE_COMPARISON_ROWS,
  type GrowthPackage,
} from "@/data/packages";
import InlineContactForm from "@/components/site/inline-contact-form";

function ComparisonCell({ val }: { val: string | boolean }) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 items-center justify-center">
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 rounded-full bg-neutral-100 text-neutral-400 items-center justify-center">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-800 whitespace-nowrap">
      {val}
    </span>
  );
}

export default function PackagesPageClient() {
  const [selectedService, setSelectedService] = useState<string>(
    "Growth Plan — $1,000/mo Pilot (Have Website)"
  );

  const selectAndScroll = (pkg: GrowthPackage) => {
    setSelectedService(pkg.contactOptionValue);
    const el = document.getElementById("package-inquiry");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pt-28 sm:pt-32 lg:pt-36 pb-20 space-y-16">
      {/* Header */}
      <section>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6"
          >
            <Link href="/" className="hover:text-neutral-950 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-[#D61B44] font-semibold">Packages</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D61B44] font-semibold">
              Monthly Growth Packages
            </p>
            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-4xl sm:text-5xl lg:text-[60px] text-neutral-950">
              Clear monthly plans with 1 &amp; 3-month reporting
              <span className="text-[#D61B44]">.</span>
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              Start with a <strong className="text-neutral-950">$1,000/mo Pilot</strong>{" "}
              if you already have a site, or{" "}
              <strong className="text-neutral-950">Launch ($1,250/mo)</strong>{" "}
              if you need a brand-new contractor website.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Column Pricing Cards */}
      <section>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {GROWTH_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-7 flex flex-col justify-between gap-6 ${
                  isFeatured
                    ? "bg-[#0B090A] text-white border border-neutral-800 shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                    : "bg-white text-neutral-900 border border-neutral-200 shadow-xs"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-xl">
                      {pkg.name}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isFeatured
                          ? "bg-[#D61B44] text-white"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  </div>

                  <p
                    className={`text-sm ${
                      isFeatured ? "text-white/70" : "text-neutral-600"
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-4xl sm:text-5xl tabular-nums">
                      {pkg.startingPrice}
                    </span>
                    <span
                      className={`text-sm ${
                        isFeatured ? "text-white/60" : "text-neutral-500"
                      }`}
                    >
                      {pkg.priceUnit}
                    </span>
                  </div>

                  <ul
                    className={`space-y-2.5 pt-3 border-t ${
                      isFeatured ? "border-white/10" : "border-neutral-100"
                    }`}
                  >
                    {pkg.visualItems.map((item) => (
                      <li
                        key={item.title}
                        className={`flex items-start gap-2.5 text-sm ${
                          isFeatured ? "text-white/85" : "text-neutral-700"
                        }`}
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isFeatured ? "text-[#FF5C7F]" : "text-[#D61B44]"
                          }`}
                        />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => selectAndScroll(pkg)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
                    isFeatured
                      ? "bg-[#D61B44] hover:bg-[#b91539] text-white"
                      : "bg-neutral-950 hover:bg-[#D61B44] text-white"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean Comparison Table */}
      <section>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
          <h2 className="font-display font-extrabold text-3xl text-neutral-950">
            Side-by-side plan comparison
          </h2>
          <div className="rounded-3xl border border-neutral-200 bg-white overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="py-4 px-6 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
                    Capability
                  </th>
                  <th className="py-4 px-6 font-display font-bold text-sm text-neutral-950 text-center">
                    Launch ($1,250/mo)
                  </th>
                  <th className="py-4 px-6 font-display font-bold text-sm text-[#D61B44] text-center">
                    Growth Pilot ($1,000/mo)
                  </th>
                  <th className="py-4 px-6 font-display font-bold text-sm text-neutral-950 text-center">
                    Scale ($2,500/mo)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability} className="hover:bg-neutral-50/70">
                    <td className="py-4 px-6 text-sm font-medium text-neutral-800">
                      {row.capability}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <ComparisonCell val={row.launch} />
                    </td>
                    <td className="py-4 px-6 text-center bg-[#D61B44]/[0.02]">
                      <ComparisonCell val={row.growth} />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <ComparisonCell val={row.scale} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="package-inquiry">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <InlineContactForm
            key={selectedService}
            defaultService={selectedService}
            heading="Lock in your monthly plan or free audit"
            subheading="Tell us your trade and market — we'll reply within 24 hours."
            ctaLabel="Submit Inquiry"
          />
        </div>
      </section>
    </div>
  );
}
