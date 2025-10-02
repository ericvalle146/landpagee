import HeroSection from "@/components/HeroSection";
import ProblemsSection from "@/components/ProblemsSection";
import FeaturesSection from "@/components/FeaturesSection";
import FunctionalityGrid from "@/components/FunctionalityGrid";
import BusinessTypesSection from "@/components/BusinessTypesSection";
import BenefitsSection from "@/components/BenefitsSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemsSection />
      <FeaturesSection />
      <FunctionalityGrid />
      <BusinessTypesSection />
      <BenefitsSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
