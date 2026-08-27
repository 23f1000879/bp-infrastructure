import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";
import { MapPin, Building, Tag, ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { updatePageSEO } from "@/lib/seo";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const currentIndex = projects.findIndex((p) => p.id === id);
  const project = projects[currentIndex];

  useEffect(() => {
    if (project) {
      updatePageSEO({
        title: `${project.title} | B P Infrastructure`,
        description: project.description || `Verified civil engineering project specification for ${project.title} located in ${project.location}.`,
        canonicalUrl: `https://bpinfrastructure.com/projects/${project.id}`,
        ogImage: project.image,
      });
      window.scrollTo(0, 0);
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#111722] text-white flex flex-col justify-between">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="font-display text-4xl mb-4">Project Not Found</h1>
          <p className="text-slate-400 mb-6">The requested project specification could not be located.</p>
          <Button asChild variant="hero">
            <Link to="/projects">Back to Projects Portfolio</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-[#111722] text-white flex flex-col">
      <Header />

      <main className="flex-1 pt-20">
        {/* Navigation Bar Header */}
        <div className="bg-[#111722] border-b border-border/40 py-4">
          <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-amber uppercase tracking-wider hover:underline"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Projects Portfolio
            </Link>
            <span className="text-xs text-slate-400 font-medium hidden sm:block">
              {project.category}
            </span>
          </div>
        </div>

        {/* Hero Section & Image */}
        <section className="py-12 bg-[#111722] border-b border-border/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-amber uppercase tracking-widest px-3 py-1 border border-amber/30 rounded-sm bg-amber/10">
                  {project.category}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl text-white tracking-wide uppercase">
                {project.title}
              </h1>

              {/* Main Project Image */}
              <div className="aspect-[16/9] overflow-hidden rounded-md bg-slate-dark border border-border/60 shadow-card">
                <img
                  src={project.image}
                  alt={`Civil engineering project: ${project.title} (${project.location})`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Architectural White Metadata & Overview Details */}
        <section className="py-16 bg-[#F7F8FA] border-t border-b border-[#D9DEE5]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Specification Grid */}
              <div className="grid sm:grid-cols-3 gap-6 p-6 bg-white border border-[#D9DEE5] rounded-md shadow-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                      Regional Location
                    </span>
                    <span className="text-base font-semibold text-[#111722]">{project.location}</span>
                  </div>
                </div>

                {project.client && (
                  <div className="flex items-start gap-3">
                    <Building className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                        Department / Client
                      </span>
                      <span className="text-base font-semibold text-[#111722]">{project.client}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Tag className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold block">
                      Civil Discipline
                    </span>
                    <span className="text-base font-semibold text-[#111722]">{project.category}</span>
                  </div>
                </div>
              </div>

              {/* Description Block */}
              {project.description && (
                <div className="space-y-4 border-b border-[#D9DEE5] pb-8">
                  <h2 className="font-display text-2xl text-[#111722] tracking-wide uppercase">
                    PROJECT OVERVIEW & SCOPE
                  </h2>
                  <p className="text-[#6B7280] text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>
              )}

              {/* Project Navigation Footer Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#D9DEE5]">
                <Link
                  to={`/projects/${prevProject.id}`}
                  className="flex items-center gap-2 text-xs font-semibold text-[#111722] hover:text-amber transition-colors uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4 text-amber" />
                  <span>Previous: {prevProject.title}</span>
                </Link>

                <Link
                  to={`/projects/${nextProject.id}`}
                  className="flex items-center gap-2 text-xs font-semibold text-[#111722] hover:text-amber transition-colors uppercase tracking-wider"
                >
                  <span>Next: {nextProject.title}</span>
                  <ArrowRight className="w-4 h-4 text-amber" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
