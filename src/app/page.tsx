import Navbar from "@/components/site/navbar";
import Hero from "@/components/site/hero";
import StatsValues from "@/components/site/stats-values";
import Services from "@/components/site/services";
import PackagesSection from "@/components/site/packages-section";
import WorkShowcase from "@/components/site/work-showcase";
import HomeProcess from "@/components/site/home-process";
import FinalCTA from "@/components/site/final-cta";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-[#F7F3F4] relative kd-editorial-canvas">
      <Navbar />
      <main className="flex-1 relative z-10">
        <Hero />
        <StatsValues />
        <Services />
        <PackagesSection />
        <WorkShowcase />
        <HomeProcess />
        <FinalCTA />
      </main>
      <Footer className="relative z-10" />
    </div>
  );
}
