import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import BrandMarquee from "@/components/site/marquee";
import PackagesSection from "@/components/site/packages-section";
import Services from "@/components/site/services";
import WhyUs from "@/components/site/why-us";
import StatsValues from "@/components/site/stats-values";
import HomeProcess from "@/components/site/home-process";
import WorkShowcase from "@/components/site/work-showcase";
import InsightsSection from "@/components/site/insights-section";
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
        {/* 01 — Contractor-First Hero + Free Consultation CTA */}
        <Hero />

        {/* 02 — Trusted Brand Logos */}
        <BrandMarquee />

        {/* 03 — 3 Simple Packages ($1,000 Pilot → 1-Year Partner) + Custom Plan + Free Consultation */}
        <PackagesSection />

        {/* 04 — 4 Focused Core Services */}
        <Services />

        {/* 05 — Why Home Remodelers & Service Brands Choose Katella Digital */}
        <WhyUs />

        {/* 06 — Proof, Not Promises */}
        <StatsValues />

        {/* 07 — How the Pilot-to-1-Year Partnership Works */}
        <HomeProcess />

        {/* 08 — Selected Work */}
        <WorkShowcase />

        {/* 09 — Insights */}
        <InsightsSection />

        {/* 10 — Free Consultation Final CTA */}
        <FinalCTA />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
