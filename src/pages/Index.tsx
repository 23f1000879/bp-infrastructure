import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Departments from "@/components/Departments";
import EnquirySection from "@/components/EnquirySection";
import ProjectCard from "@/components/ProjectCard";
import BuildStory from "@/components/home/BuildStory";
import { getProject, projects } from "@/data/projects";
import { services } from "@/data/services";
import { updatePageSEO } from "@/lib/seo";

const facts = [
  { value: "30+", label: "projects completed" },
  { value: "₹3 Cr+", label: "total project value" },
  { value: "2019", label: "established" },
  { value: "ISO 9001", label: "2015 certified" },
];

const lead = getProject("water-reservoir-bikaner-1");
const wide = getProject("rural-road-rajasthan");
const pair = [getProject("reservoir-development-bikaner-district"), getProject("reservoir-development-bikaner-region")];

const Index = () => {
  const [enquiryType, setEnquiryType] = useState("water");
  const enquiryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    updatePageSEO({
      title: "B P Infrastructure | Reservoir & Road Construction in Rajasthan",
      description:
        "B P Infrastructure builds water reservoirs, roads and civil works across Rajasthan. Based in Nokha, Bikaner. 30+ projects completed since 2019.",
      canonicalUrl: "https://www.bpinfrastructure.in/",
      ogImage: "/og-image.jpg",
    });
    if (window.location.hash === "#enquiry") enquiryRef.current?.scrollIntoView();
  }, []);

  const askAbout = (serviceId: string) => {
    setEnquiryType(serviceId);
    enquiryRef.current?.scrollIntoView();
    enquiryRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: true });
  };

  return (
    <>
      <BuildStory />

      <section aria-labelledby="trust-heading" className="py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="trust-heading" className="title-section">
              Public departments have put us to work
            </h2>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-muted-foreground">{fact.label}</dt>
                  <dd className="whitespace-nowrap text-3xl font-bold tracking-[-0.03em] lg:text-5xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Departments className="self-end" />
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="bg-white py-20 lg:py-32">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <h2 id="projects-heading" className="title-section">
              Real sites, real ground
            </h2>
            <Link to="/projects" className="text-link">
              See all {projects.length} projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ProjectCard
                project={lead}
                sizes="(min-width: 1024px) 40vw, 100vw"
                shape="aspect-[4/5] lg:aspect-auto lg:h-[47rem]"
              />
            </div>
            <div className="grid content-between gap-y-10 lg:col-span-7">
              <ProjectCard
                project={wide}
                sizes="(min-width: 1024px) 56vw, 100vw"
                shape="aspect-[16/9] lg:aspect-auto lg:h-[22rem]"
              />
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {pair.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    sizes="(min-width: 1024px) 28vw, 48vw"
                    shape="aspect-[4/5] lg:aspect-auto lg:h-[16.5rem]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="bg-sky py-20 lg:py-32">
        <div className="wrap">
          <h2 id="services-heading" className="title-section max-w-[16ch]">
            What can we build for you?
          </h2>
          <ul className="mt-10 border-t border-ink/30 lg:mt-14">
            {services.map((service) => (
              <li key={service.id} className="border-b border-ink/30">
                <button
                  type="button"
                  onClick={() => askAbout(service.id)}
                  className="group grid w-full gap-x-8 gap-y-2 py-6 text-left lg:grid-cols-12 lg:items-center lg:py-8"
                >
                  <span className="text-2xl font-bold tracking-[-0.025em] lg:col-span-5 lg:text-4xl">{service.title}</span>
                  <span className="leading-relaxed lg:col-span-5">{service.description}</span>
                  <span className="flex min-h-11 items-center gap-2 font-semibold lg:col-span-2 lg:justify-end">
                    Ask about this
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection ref={enquiryRef} type={enquiryType} onTypeChange={setEnquiryType} />
    </>
  );
};

export default Index;
