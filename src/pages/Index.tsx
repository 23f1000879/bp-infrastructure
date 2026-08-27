import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { OfficeLocationMap } from "@/components/OfficeLocationMap";
import Footer from "@/components/Footer";
import { updatePageSEO } from "@/lib/seo";

const Index = () => {
  useEffect(() => {
    updatePageSEO({
      title: "B P Infrastructure | Civil Engineering & Construction Solutions",
      description: "B P Infrastructure delivers civil engineering, water reservoir construction, and road infrastructure development across Rajasthan. 6+ years experience, 30+ projects completed.",
      canonicalUrl: "https://bpinfrastructure.com/",
      ogImage: "/og-image.jpg",
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
        <OfficeLocationMap />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
