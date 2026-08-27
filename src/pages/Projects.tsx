import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projects, projectCategories, Project } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { MapPin, Building, Filter, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { updatePageSEO } from "@/lib/seo";
import { Link } from "react-router-dom";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    updatePageSEO({
      title: "Project Portfolio | B P Infrastructure",
      description: "A showcase of verified civil engineering, water reservoir construction, and road infrastructure projects undertaken by B P Infrastructure across Rajasthan.",
      canonicalUrl: "https://bpinfrastructure.com/projects",
      ogImage: "/og-image.jpg",
    });
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#111722] text-white flex flex-col">
      <Header />

      <main className="flex-1 pt-20">
        {/* Project Portfolio Hero */}
        <section className="py-16 sm:py-24 bg-[#111722] border-b border-border/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
                Executed Works & Portfolio
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mt-2 mb-4 tracking-wide uppercase">
                PROJECT PORTFOLIO
              </h1>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                A verified showcase of civil engineering, water reservoir construction, and road infrastructure projects undertaken by B P Infrastructure across Rajasthan.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filters & Projects Grid */}
        <section className="py-16 sm:py-24 bg-[#111722]">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 border-b border-border/40 pb-6">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                <Filter className="w-4 h-4 text-amber" />
                <span>Filter By Category:</span>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project Category Filters">
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    id={`tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                    aria-selected={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-amber ${
                      activeCategory === cat
                        ? "bg-amber text-slate-dark font-bold shadow-sm"
                        : "bg-[#161D29] border border-border/60 text-slate-300 hover:text-white hover:border-amber/50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-[#161D29] rounded-md border border-border/60 overflow-hidden hover:border-amber/60 hover:shadow-card transition-all duration-300 flex flex-col cursor-pointer"
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${project.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-dark">
                    <img
                      src={project.image}
                      alt={`Project photography: ${project.title} (${project.location})`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading={idx < 3 ? "eager" : "lazy"}
                    />
                    <div className="absolute top-3 left-3 bg-[#111722]/95 backdrop-blur-sm px-3 py-1 rounded-sm border border-border/50">
                      <span className="text-xs font-semibold text-amber uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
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

            {filteredProjects.length === 0 && (
              <div className="text-center py-16 bg-[#161D29] border border-border/40 rounded-md">
                <p className="text-slate-400 text-sm">No projects found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Architectural White Departments Served Banner */}
        <section className="py-16 bg-[#F7F8FA] border-t border-b border-[#D9DEE5]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
                Public Sector Experience
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#111722] mt-2 tracking-wide">
                DEPARTMENTS & INSTITUTIONS SERVED
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {siteConfig.clients.map((client) => (
                <div
                  key={client.name}
                  className="p-6 bg-white border border-[#D9DEE5] rounded-md text-center hover:border-amber/80 hover:shadow-sm transition-all flex flex-col items-center justify-center min-h-[100px]"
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

        {/* Contact Banner */}
        <section className="py-16 bg-[#111722] border-t border-border/30">
          <div className="container mx-auto px-4 lg:px-8 text-center max-w-2xl">
            <h3 className="font-display text-3xl text-white tracking-wide mb-4">
              HAVE AN OFFICIAL ENQUIRY?
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Contact our office for technical correspondence, department inquiries, or official communication.
            </p>
            <Button asChild variant="hero" size="lg" className="uppercase tracking-wider font-semibold">
              <Link to="/contact">
                Contact Office
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Projects;
