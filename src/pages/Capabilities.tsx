import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import EnquiryBand from "@/components/EnquiryBand";
import Photo from "@/components/Photo";
import { services } from "@/data/services";
import { updatePageSEO } from "@/lib/seo";

const photos: Record<string, { name: string; alt: string }> = {
  water: { name: "project-water-4", alt: "Stone-lined reservoir basin with a concrete edge" },
  road: { name: "project-water-3", alt: "Graded earthworks with vehicle tracks beside a concrete structure" },
};

const pictured = services.filter((service) => photos[service.id]);
const others = services.filter((service) => !photos[service.id]);

const Capabilities = () => {
  useEffect(() => {
    updatePageSEO({
      title: "Services | B P Infrastructure",
      description:
        "Water reservoir construction, road construction, project management, infrastructure development and renovation across Rajasthan.",
      canonicalUrl: "https://www.bpinfrastructure.in/capabilities",
      ogImage: "/og-image.jpg",
    });
  }, []);

  return (
    <>
      <section className="wrap pb-16 pt-32 lg:pb-24 lg:pt-44">
        <h1 className="title-page max-w-[15ch]">From bare ground to handover</h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground lg:text-xl lg:leading-relaxed">
          Reservoirs and roads are the heart of our work. We also manage, build and restore the structures around them.
        </p>
      </section>

      {pictured.map((service, i) => (
        <section key={service.id} className={i % 2 ? "" : "bg-white"}>
          <div className="wrap grid gap-8 py-14 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
            <div className={`aspect-[4/3] overflow-hidden rounded-md bg-secondary ${i % 2 ? "lg:order-2" : ""}`}>
              <Photo
                {...photos[service.id]}
                sizes="(min-width: 1024px) 46vw, 100vw"
                priority={i === 0}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="title-section">{service.title}</h2>
              <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-muted-foreground">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
                <Link to={`/contact?type=${service.id}`} className="text-link">
                  Ask about this
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to={`/projects?type=${service.id}`} className="text-link">
                  See the projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section aria-label="Other services" className="bg-white">
        <ul className="wrap py-14 lg:py-24">
          {others.map((service) => (
            <li
              key={service.id}
              className="grid gap-x-8 gap-y-2 border-t border-border py-8 last:border-b lg:grid-cols-12 lg:items-center"
            >
              <h2 className="text-2xl font-bold tracking-[-0.025em] lg:col-span-5 lg:text-3xl">{service.title}</h2>
              <p className="leading-relaxed text-muted-foreground lg:col-span-5">{service.description}</p>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  to={`/contact?type=${service.id}`}
                  className="text-link"
                  aria-label={`Ask about ${service.title}`}
                >
                  Ask about this
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <EnquiryBand title="Tell us what the site needs" />
    </>
  );
};

export default Capabilities;
