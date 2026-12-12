import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import BrandMarquee from "@/components/site/marquee";
import PackagesSection from "@/components/site/packages-section";
import Services from "@/components/site/services";
import HomeProcess from "@/components/site/home-process";
import StatsValues from "@/components/site/stats-values";
import WorkShowcase from "@/components/site/work-showcase";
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
        {/* 01 — Minimal Contractor Hero */}
        <Hero />

        {/* 02 — Brand Logo Strip */}
        <BrandMarquee />

        {/* 03 — 3 Visual Packages (Launch $1,250 · Growth Pilot $1,000 · Scale $2,500) + Custom + Free Consult */}
        <PackagesSection />

        {/* 04 — 4 Visual Core Service Cards */}
        <Services />

        {/* 05 — 3-Step Visual Journey */}
        <HomeProcess />

        {/* 06 — Minimal 4-Number Proof Strip */}
        <StatsValues />

        {/* 07 — Selected Visual Work */}
        <WorkShowcase />

        {/* 08 — Free Consultation CTA */}
        <FinalCTA />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
