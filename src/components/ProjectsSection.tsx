import { ArrowUpRight } from "lucide-react";
import projectWater1 from "@/assets/project-water-1.png";
import projectWater2 from "@/assets/project-water-2.png";
import projectWater3 from "@/assets/project-water-3.png";
import projectWater4 from "@/assets/project-water-4.png";
import projectRoad1 from "@/assets/project-road-1.png";
import projectRoad2 from "@/assets/project-road-2.png";
import projectRoad3 from "@/assets/project-road-3.png";

const projects = [
  {
    image: projectWater1,
    title: "Water Reservoir Construction",
    category: "Water Infrastructure",
    location: "Bikaner District",
  },
  {
    image: projectWater2,
    title: "Water Reservoir Project",
    category: "Water Infrastructure",
    location: "Bikaner District",
  },
  {
    image: projectWater3,
    title: "Water Storage Facility",
    category: "Water Infrastructure",
    location: "Rajasthan",
  },
  {
    image: projectWater4,
    title: "Reservoir Development",
    category: "Water Infrastructure",
    location: "Bikaner Region",
  },
  {
    image: projectRoad1,
    title: "Rural Road Construction",
    category: "Road Construction",
    location: "Bikaner District",
  },
  {
    image: projectRoad2,
    title: "Highway Development",
    category: "Road Construction",
    location: "Rajasthan",
  },
  {
    image: projectRoad3,
    title: "Road Infrastructure",
    category: "Road Construction",
    location: "Bikaner Region",
  },
];

const clients = [
  "PWD Bikaner",
  "WDSC Bikaner", 
  "WDSC Chittorgarh",
  "DCF Forest Bikaner",
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-slate-dark">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <span className="text-amber font-medium uppercase tracking-widest text-sm">Portfolio</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-primary-foreground mt-4">
              OUR PROJECTS
            </h2>
          </div>
          <p className="text-primary-foreground/60 max-w-md mt-4 lg:mt-0">
            Explore our portfolio of landmark projects that showcase our commitment to quality and innovation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-dark via-slate-dark/50 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-medium text-amber uppercase tracking-wider">{project.category}</span>
                <h3 className="font-display text-lg text-primary-foreground mt-1">
                  {project.title}
                </h3>
                <span className="text-primary-foreground/60 text-xs">{project.location}</span>
              </div>

              {/* Hover Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-amber/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-4 h-4 text-amber" />
              </div>
            </div>
          ))}
        </div>

        {/* Clients Section */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="text-amber font-medium uppercase tracking-widest text-sm">Trusted By</span>
            <h3 className="font-display text-3xl sm:text-4xl text-primary-foreground mt-4">
              OUR ESTEEMED CLIENTS
            </h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
            {clients.map((client) => (
              <div
                key={client}
                className="px-8 py-4 bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg hover:border-amber/50 hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <span className="text-primary-foreground font-medium whitespace-nowrap">{client}</span>
              </div>
            ))}
            <div className="px-8 py-4 bg-amber/10 border border-amber/30 rounded-lg">
              <span className="text-amber font-medium">& Many More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
