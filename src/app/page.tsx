import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import PackagesSection from "@/components/site/packages-section";
import HomeProcess from "@/components/site/home-process";
import HomeFaq from "@/components/site/home-faq";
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
        {/* 01 — Editorial Hero + Interactive Industry Orbit */}
        <Hero />

        {/* 02 — What We Do: Scroll-Driven Core Services */}
        <Services />

        {/* 03 — Side-by-Side Monthly Packages */}
        <PackagesSection />

        {/* 04 — Our Process: From Idea to Impact (4 Connected Circles) */}
        <HomeProcess />

        {/* 05 — Contractor & Service FAQs */}
        <HomeFaq />

        {/* 06 — Compact Visual CTA Card */}
        <FinalCTA />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
