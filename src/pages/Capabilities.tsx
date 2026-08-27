import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/ServicesSection";
import { updatePageSEO } from "@/lib/seo";

const Capabilities = () => {
  useEffect(() => {
    updatePageSEO({
      title: "Core Capabilities | B P Infrastructure",
      description: "Technical engineering capabilities including Water Reservoir Construction, Road Infrastructure, Project Oversight, and Civil Works.",
      canonicalUrl: "https://bpinfrastructure.com/capabilities",
      ogImage: "/og-image.jpg",
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Capabilities;
