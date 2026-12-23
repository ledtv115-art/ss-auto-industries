import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProductsSection } from "@/components/ProductsSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { GallerySection } from "@/components/GallerySection";
import { EnquirySection } from "@/components/EnquirySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <CapabilitiesSection />
        <WhyChooseUsSection />
        <IndustriesSection />
        <GallerySection />
        <EnquirySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
