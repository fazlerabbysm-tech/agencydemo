import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, LayoutGrid } from "lucide-react";
import PageShell from "@/components/site/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative pt-32 sm:pt-36 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[920px] px-5 sm:px-6 md:px-10">
          <div className="kd-obsidian-card rounded-3xl p-8 sm:p-12 lg:p-16 text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5C7F]/35 bg-[#EB0F38]/12 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF8CA4]">
              <Compass className="h-3.5 w-3.5 text-[#FF2E55]" />
              <span>Error 404 · Route Not Found</span>
            </div>

            <p
              aria-hidden="true"
              className="font-display font-extrabold text-[84px] sm:text-[120px] leading-none tracking-[-0.05em] bg-gradient-to-b from-white via-[#FF8CA4] to-[#EB0F38] bg-clip-text text-transparent select-none"
            >
              404
            </p>

            <h1 className="font-display font-extrabold tracking-[-0.03em] text-2xl sm:text-4xl text-white">
              This page doesn&apos;t exist
              <span className="text-[#FF2E55]">.</span>
            </h1>

            <p className="text-sm sm:text-base text-white/70 max-w-lg mx-auto leading-relaxed">
              The URL you entered may have moved or been mistyped. Jump back to
              our homepage, explore our 4 core contractor growth services, or
              compare monthly packages.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/"
                className="kd-cta-glow group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                <span>Back to Home</span>
              </Link>

              <Link
                href="/packages"
                className="group inline-flex items-center gap-2 rounded-full border border-[#FF5C7F]/45 bg-gradient-to-r from-[#2c0511]/85 via-[#49091c]/75 to-[#1f040c]/85 px-6 py-3.5 text-sm font-semibold text-white hover:border-[#FF5C7F]/80 hover:-translate-y-0.5 transition-all duration-200"
              >
                <LayoutGrid className="h-4 w-4 text-[#FF5C7F]" />
                <span>View Packages</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white/85 hover:text-white hover:border-white/35 transition-colors"
              >
                <span>Free Consultation</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF4D73]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
