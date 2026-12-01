import FeaturedTutionSection from "@/components/home/FeaturedTutionSection";
import HeroSection from "@/components/home/HeroSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PlatformStatisticsTestimonialsSection from "@/components/home/PlatformStatisticsTestimonialsSection";
import PricingSection from "@/components/home/PricingSection";
import SubjectsSection from "@/components/home/SubjectsSection";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <SubjectsSection />
            <FeaturedTutionSection />
            <HowItWorksSection />
            <PricingSection />
            <PlatformStatisticsTestimonialsSection />
            <Footer />
        </div>
    );
}