import Navigation from "@/components/Navigation";
import HeroSection from "@/sections/HeroSection";
import DemonstrationSection from "@/sections/DemonstrationSection";
import FeaturesSection from "@/sections/FeaturesSection";
import SmartMemorySection from "@/sections/SmartMemorySection";
import CarouselSection from "@/sections/CarouselSection";
import PlansSection from "@/sections/PlansSection";
import FooterSection from "@/sections/FooterSection";

export default function Home() {
  return (
    <div className="bg-dark min-h-[100dvh]">
      <Navigation />
      <main>
        <HeroSection />
        <DemonstrationSection />
        <FeaturesSection />
        <SmartMemorySection />
        <CarouselSection />
        <PlansSection />
      </main>
      <FooterSection />
    </div>
  );
}
