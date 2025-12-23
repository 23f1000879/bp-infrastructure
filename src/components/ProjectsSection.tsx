import { ArrowUpRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    image: project1,
    title: "Water Reservoir Project",
    category: "Water Infrastructure",
    location: "Bikaner District",
    client: "WDSC Bikaner",
  },
  {
    image: project2,
    title: "Rural Road Development",
    category: "Road Construction",
    location: "Chittorgarh Region",
    client: "PWD Bikaner",
  },
  {
    image: project3,
    title: "Forest Infrastructure Development",
    category: "Infrastructure",
    location: "Bikaner Forest Division",
    client: "DCF Forest Bikaner",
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
              FEATURED PROJECTS
            </h2>
          </div>
          <p className="text-primary-foreground/60 max-w-md mt-4 lg:mt-0">
            Explore our portfolio of landmark projects that showcase our commitment to quality and innovation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-dark via-slate-dark/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-amber uppercase tracking-wider">{project.category}</span>
                  <span className="text-primary-foreground/40">•</span>
                  <span className="text-xs text-primary-foreground/60">{project.location}</span>
                </div>
                <h3 className="font-display text-2xl text-primary-foreground mb-1 group-hover:text-amber transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-primary-foreground/60 text-sm">Client: {project.client}</span>
                  <div className="w-10 h-10 rounded-full bg-amber/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-5 h-5 text-amber" />
                  </div>
                </div>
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
