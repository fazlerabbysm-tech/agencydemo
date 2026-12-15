import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import StatsValues from "@/components/site/stats-values";
import WorkShowcase from "@/components/site/work-showcase";
import PackagesSection from "@/components/site/packages-section";
import HomeProcess from "@/components/site/home-process";
import FinalCTA from "@/components/site/final-cta";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-neutral-900 relative kd-canvas-bg">
      <Navbar />
      <main className="flex-1 relative z-10">
        <Hero />
        <Services />
        <StatsValues />
        <WorkShowcase />
        <PackagesSection />
        <HomeProcess />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
