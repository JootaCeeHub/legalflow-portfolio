
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/home/HeroSection";
import MainFeatures from "@/components/home/MainFeatures";
import ServicesGrid from "@/components/home/ServicesGrid";
import SpecializedServices from "@/components/home/SpecializedServices";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CallToAction from "@/components/home/CallToAction";
import Footer from "@/components/Footer";
import LiveChat from "@/components/chat/LiveChat";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <MainFeatures />
      <ServicesGrid />
      <SpecializedServices />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Footer />
      <LiveChat />
    </div>
  );
};

export default Index;
