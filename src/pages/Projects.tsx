import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import EnquiryBand from "@/components/EnquiryBand";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { updatePageSEO } from "@/lib/seo";

const filters = [
  { id: "all", label: "All", matches: projects },
  { id: "water", label: "Water", matches: projects.filter((p) => p.category === "Water Infrastructure") },
  { id: "road", label: "Roads", matches: projects.filter((p) => p.category === "Road Construction") },
];

const Projects = () => {
  const [params, setParams] = useSearchParams();
  const active = filters.find((f) => f.id === params.get("type")) ?? filters[0];

  useEffect(() => {
    updatePageSEO({
      title: "Projects | B P Infrastructure",
      description:
        "Water reservoir and road construction projects by B P Infrastructure in Bikaner District and across Rajasthan.",
      canonicalUrl: "https://www.bpinfrastructure.in/projects",
      ogImage: "/og-image.jpg",
    });
  }, []);

  return (
    <>
      <section className="wrap pb-20 pt-32 lg:pb-32 lg:pt-44">
        <h1 className="title-page max-w-[14ch]">Built in Bikaner, and beyond</h1>
        <div className="mt-10 flex flex-wrap gap-2 lg:mt-14" role="group" aria-label="Show projects by type">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={filter === active}
              onClick={() => setParams(filter.id === "all" ? {} : { type: filter.id }, { replace: true })}
              className={`min-h-11 rounded-md border px-5 font-semibold transition-colors ${
                filter === active ? "border-ink bg-ink text-white" : "border-input hover:border-ink"
              }`}
            >
              {filter.label} ({filter.matches.length})
            </button>
          ))}
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {active.matches.map((project, i) => (
            <li key={project.id}>
              <ProjectCard
                as="h2"
                project={project}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                priority={i === 0}
              />
            </li>
          ))}
        </ul>
      </section>
      <EnquiryBand title="Have a site like one of these?" />
    </>
  );
};

export default Projects;
