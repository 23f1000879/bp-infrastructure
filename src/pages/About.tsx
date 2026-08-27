import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import { updatePageSEO } from "@/lib/seo";

const About = () => {
  useEffect(() => {
    updatePageSEO({
      title: "About Us | B P Infrastructure",
      description: "Learn about B P Infrastructure's background, ISO 9001:2015 accreditation, 6+ years experience, and civil engineering capabilities in Rajasthan.",
      canonicalUrl: "https://bpinfrastructure.com/about",
      ogImage: "/og-image.jpg",
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
