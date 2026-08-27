import { useEffect } from "react";
import { X, MapPin, Building, Tag } from "lucide-react";
import { Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ProjectLightboxProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectLightbox = ({ project, onClose }: ProjectLightboxProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-dark/90 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-card border border-border/80 rounded-md overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-slate-dark">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-amber uppercase tracking-widest px-2.5 py-0.5 border border-amber/30 rounded-sm bg-amber/10">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-foreground/80 hover:text-amber hover:bg-slate-surface transition-colors focus:outline-none focus:ring-2 focus:ring-amber"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Main Image */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-slate-surface border border-border/40">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Project Header Info */}
          <div>
            <h2 id="lightbox-title" className="font-display text-3xl sm:text-4xl text-foreground tracking-wide mb-2">
              {project.title}
            </h2>
            {project.description && (
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            )}
          </div>

          {/* Metadata Specification Grid */}
          <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border/40 bg-slate-dark/50 p-4 rounded-md border border-border/30">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                  Location
                </span>
                <span className="text-sm font-medium text-foreground">{project.location}</span>
              </div>
            </div>

            {project.client && (
              <div className="flex items-start gap-2.5">
                <Building className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                    Department / Client
                  </span>
                  <span className="text-sm font-medium text-foreground">{project.client}</span>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2.5">
              <Tag className="w-4 h-4 text-amber shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                  Category Focus
                </span>
                <span className="text-sm font-medium text-foreground">{project.category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-border/40 bg-slate-dark flex justify-between items-center">
          <Link
            to={`/projects/${project.id}`}
            onClick={onClose}
            className="text-xs font-semibold text-amber hover:underline uppercase tracking-wider"
          >
            View Full Specification Page →
          </Link>
          <Button variant="outline" size="sm" onClick={onClose} className="uppercase text-xs font-semibold">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};
