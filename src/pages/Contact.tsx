import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { OfficeLocationMap } from "@/components/OfficeLocationMap";
import { updatePageSEO } from "@/lib/seo";

const Contact = () => {
  useEffect(() => {
    updatePageSEO({
      title: "Official Enquiries & Location | B P Infrastructure",
      description: "Official enquiries, contact details, and Google Maps location view for B P Infrastructure office in Nokha, Bikaner, Rajasthan.",
      canonicalUrl: "https://bpinfrastructure.com/contact",
      ogImage: "/og-image.jpg",
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <ContactSection />
        <OfficeLocationMap />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
