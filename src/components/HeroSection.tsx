import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Construction site at sunset with crane and steel framework"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-dark via-slate-dark/90 to-slate-dark/60" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber/10 border border-amber/30 rounded-full mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <Shield className="w-4 h-4 text-amber" />
            <span className="text-amber text-sm font-medium">Trusted Since 1995</span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-primary-foreground leading-[0.95] mb-6 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            BUILDING THE <span className="text-gradient">FUTURE</span>
            <br />
            WITH EXCELLENCE
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg sm:text-xl text-primary-foreground/70 max-w-xl mb-8 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            B P Infrastructure delivers world-class construction solutions for Government and industrial projects with
            uncompromising quality and safety.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="xl">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              View Our Work
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/10 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-primary-foreground">50+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Projects Completed</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-primary-foreground">10+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Expert Team Members</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-primary-foreground">6+</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
