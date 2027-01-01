import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  sizes: string;
  /** Shape of the photo, as a Tailwind aspect class. */
  shape?: string;
  priority?: boolean;
  as?: "h2" | "h3";
}

const ProjectCard = ({ project, sizes, shape = "aspect-[4/5]", priority, as: Title = "h3" }: ProjectCardProps) => (
  <Link to={`/projects/${project.id}`} className="group block rounded-md">
    <div className={`overflow-hidden rounded-md bg-secondary ${shape}`}>
      <Photo
        name={project.photo}
        alt=""
        sizes={sizes}
        priority={priority}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    </div>
    <Title className="title-item mt-4 decoration-amber decoration-2 underline-offset-4 group-hover:underline">
      {project.title}
    </Title>
    <p className="mt-1 text-muted-foreground">
      {project.category}, {project.location}
    </p>
  </Link>
);

export default ProjectCard;
