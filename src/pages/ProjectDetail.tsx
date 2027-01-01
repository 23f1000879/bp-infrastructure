import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Photo, { photoUrl } from "@/components/Photo";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { updatePageSEO } from "@/lib/seo";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  const fullTitle =
    project && !project.title.includes(project.location) ? `${project.title}, ${project.location}` : project?.title;

  useEffect(() => {
    if (!project) return;
    updatePageSEO({
      title: `${fullTitle} | B P Infrastructure`,
      description: project.description ?? `${project.title} in ${project.location} by B P Infrastructure.`,
      canonicalUrl: `https://www.bpinfrastructure.in/projects/${project.id}`,
      ogImage: photoUrl(project.photo, 800),
    });
  }, [project, fullTitle]);

  if (!project) return <NotFound />;

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    { label: "Location", value: project.location },
    { label: "Type of work", value: project.category },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
  ];

  return (
    <div className="wrap pb-16 pt-28 lg:pb-24 lg:pt-36">
      <Link to="/projects" className="text-link">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>
      <article className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-7">
          <Photo
            key={project.id}
            name={project.photo}
            alt={`Site photo: ${fullTitle}`}
            sizes="(min-width: 1024px) 56vw, 100vw"
            priority
            className="max-h-[85svh] w-full rounded-md bg-secondary object-cover"
          />
        </div>
        <div className="lg:col-span-5 lg:self-center">
          <h1 className="font-bold leading-[1] tracking-[-0.035em] text-[clamp(2.5rem,5vw,4.5rem)]">{project.title}</h1>
          {project.description && (
            <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-muted-foreground">{project.description}</p>
          )}
          <dl className="mt-8 border-t border-border">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-b border-border py-4">
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd className="text-right font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="hero" size="xl" className="mt-8 max-sm:w-full">
            <Link to={`/contact?type=${project.category === "Road Construction" ? "road" : "water"}`}>
              Ask about similar work
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </article>
      <nav aria-label="More projects" className="mt-16 grid border-t border-border sm:grid-cols-2 lg:mt-24">
        {[
          { label: "Previous", project: previous, side: "sm:pr-8" },
          { label: "Next", project: next, side: "sm:border-l sm:border-border sm:pl-8 sm:text-right" },
        ].map((item) => (
          <Link
            key={item.label}
            to={`/projects/${item.project.id}`}
            className={`group py-6 max-sm:border-b max-sm:border-border ${item.side}`}
          >
            <span className="text-muted-foreground">{item.label}</span>
            <span className="title-item mt-1 block decoration-amber decoration-2 underline-offset-4 group-hover:underline">
              {item.project.title}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default ProjectDetail;
