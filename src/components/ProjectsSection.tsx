import { MapPin, Building } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/config/site";

const ProjectsSection = () => {
  return (
    <>
      {/* Dark Navy Projects Section */}
      <section id="projects" className="py-24 bg-[#111722] border-t border-border/30">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 border-b border-border/40 pb-8">
            <div>
              <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
                Portfolio of Work
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-2 tracking-wide">
                FEATURED PROJECTS
              </h2>
            </div>
            <p className="text-slate-400 text-base max-w-md leading-relaxed">
              Explore our portfolio of civil engineering and infrastructure projects executed across Rajasthan.
            </p>
          </div>

          {/* Projects Grid — Touch Accessible & Permanent Metadata */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#161D29] rounded-md border border-border/60 overflow-hidden hover:border-amber/60 hover:shadow-card transition-all duration-300 flex flex-col"
              >
                {/* Image Box */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-dark">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#111722]/95 backdrop-blur-sm px-3 py-1 rounded-sm border border-border/50">
                    <span className="text-xs font-semibold text-amber uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Metadata — Accessible on All Screens */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-[#161D29]">
                  <div>
                    <h3 className="font-display text-2xl text-white mb-2 group-hover:text-amber transition-colors tracking-wide">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                        {project.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs text-slate-400 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    {project.client && (
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Building className="w-3.5 h-3.5 text-amber shrink-0" />
                        <span className="font-semibold">{project.client}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural White Departments Served Section */}
      <section className="py-20 bg-[#F7F8FA] border-t border-b border-[#D9DEE5]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
              Public Sector Experience
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-[#111722] mt-2 tracking-wide">
              DEPARTMENTS & INSTITUTIONS SERVED
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {siteConfig.clients.map((client) => (
              <div
                key={client.name}
                className="p-6 bg-white border border-[#D9DEE5] rounded-md text-center hover:border-amber/80 hover:shadow-sm transition-all flex flex-col items-center justify-center min-h-[110px]"
              >
                <span className="font-display text-xl sm:text-2xl text-[#111722] tracking-wide block">
                  {client.name}
                </span>
                {client.fullName && (
                  <span className="text-[11px] text-[#6B7280] font-medium mt-1 leading-tight">
                    {client.fullName}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectsSection;
