import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhySection from "@/components/WhySection";
import PortfolioSection from "@/components/PortfolioSection";
import ResultsSection from "@/components/ResultsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Globe } from "@/components/ui/cobe-globe";

const Index = () => (
  <div className="min-h-screen bg-background relative">
    {/* Fixed globe background — dark Earth with visible continents */}
    <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
      <div className="w-[350px] h-[350px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px]">
        <Globe speed={0.005} />
      </div>
    </div>

    {/* Content */}
    <div className="relative z-10">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhySection />
      <PortfolioSection />
      <ResultsSection />
      <ContactSection />
      <Footer />
    </div>
  </div>
);

export default Index;
