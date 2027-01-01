import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EnquirySection from "@/components/EnquirySection";
import { siteConfig } from "@/config/site";
import { enquiryTypes } from "@/data/services";
import { updatePageSEO } from "@/lib/seo";

const Contact = () => {
  const [params] = useSearchParams();
  const asked = params.get("type");
  const [type, setType] = useState(enquiryTypes.some((t) => t.id === asked) ? asked! : "water");

  useEffect(() => {
    updatePageSEO({
      title: "Contact | B P Infrastructure",
      description:
        "Discuss a reservoir, road or civil works project with B P Infrastructure. Call, WhatsApp or visit the office in Nokha, Bikaner, Rajasthan.",
      canonicalUrl: "https://www.bpinfrastructure.in/contact",
      ogImage: "/og-image.jpg",
    });
  }, []);

  return (
    <>
      <EnquirySection as="h1" type={type} onTypeChange={setType} />
      <section aria-labelledby="map-heading" className="wrap py-16 lg:py-24">
        <h2 id="map-heading" className="title-section">
          Find the office
        </h2>
        <iframe
          title="Map showing the B P Infrastructure office near Nokha, Bikaner"
          src={siteConfig.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-8 h-[22rem] w-full rounded-md border-0 bg-secondary lg:h-[30rem]"
        />
      </section>
    </>
  );
};

export default Contact;
