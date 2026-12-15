import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import PackagesSection from "@/components/site/packages-section";
import WorkShowcase from "@/components/site/work-showcase";
import HomeProcess from "@/components/site/home-process";
import StatsValues from "@/components/site/stats-values";
import FinalCTA from "@/components/site/final-cta";
import Footer from "@/components/site/footer";
import CursorGlow from "@/components/site/cursor-glow";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-white relative kd-canvas-bg">
      <div aria-hidden="true" className="h-0 w-0" />
      <CursorGlow />
      <Navbar />
      <main className="flex-1 relative z-10">
        {/* 01 — Editorial Hero + Visual Frame + Trusted Brands */}
        <Hero />

        {/* 02 — What We Do: 2x2 Visual Core Services */}
        <Services />

        {/* 03 — Interactive Monthly Packages Pricing Tabs */}
        <PackagesSection />

        {/* 04 — Contractor Portfolio & 99Creatives Track Record */}
        <WorkShowcase />

        {/* 05 — Our Process: From Idea to Impact (4 Connected Circles) */}
        <HomeProcess />

        {/* 06 — Unified 4-Metric Horizontal Ribbon */}
        <StatsValues />

        {/* 07 — Compact Visual CTA Card */}
        <FinalCTA />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
