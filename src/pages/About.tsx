import { useEffect } from "react";
import Departments from "@/components/Departments";
import EnquiryBand from "@/components/EnquiryBand";
import Photo from "@/components/Photo";
import { siteConfig } from "@/config/site";
import { updatePageSEO } from "@/lib/seo";

const facts = [
  { label: "Established", value: "2019" },
  { label: "Projects completed", value: "30+" },
  { label: "Total project value", value: "₹3 Cr+" },
  { label: "Team", value: "10+ people" },
  { label: "Quality management", value: "ISO 9001:2015 certified" },
  { label: "Office", value: `${siteConfig.address.city}, ${siteConfig.address.district}` },
];

const About = () => {
  useEffect(() => {
    updatePageSEO({
      title: "About | B P Infrastructure",
      description:
        "B P Infrastructure is an ISO 9001:2015 certified civil contractor from Nokha, Bikaner, building reservoirs and roads in Rajasthan since 2019.",
      canonicalUrl: "https://www.bpinfrastructure.in/about",
      ogImage: "/og-image.jpg",
    });
  }, []);

  return (
    <>
      <section className="wrap grid gap-10 pb-20 pt-32 lg:grid-cols-12 lg:gap-16 lg:pb-32 lg:pt-44">
        <div className="lg:col-span-7">
          <h1 className="title-page">A Bikaner contractor that knows this ground</h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted-foreground lg:text-xl lg:leading-relaxed">
            B P Infrastructure started in 2019 in Desalsar Bhatiyan, a village near Nokha. We build water reservoirs,
            roads and public utilities across Rajasthan, for government departments and industry.
          </p>
          <dl className="mt-12 border-t border-border">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-b border-border py-4 text-lg">
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd className="text-right font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5">
          <Photo
            name="project-road-2"
            alt="Crew laying stone on the sloping bank of a reservoir"
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
            className="h-full max-h-[52rem] w-full rounded-md bg-secondary object-cover"
          />
        </div>
      </section>
      <section aria-labelledby="departments-heading" className="bg-white">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <h2 id="departments-heading" className="title-section">
            Departments we have served
          </h2>
          <Departments />
        </div>
      </section>
      <EnquiryBand title="Let’s look at your site" />
    </>
  );
};

export default About;
