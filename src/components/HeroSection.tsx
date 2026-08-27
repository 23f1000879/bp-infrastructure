import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, Users, FileCheck } from "lucide-react";
import heroImage from "@/assets/hero-construction.webp";
import { siteConfig } from "@/config/site";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="BP Infrastructure heavy civil construction and engineering site"
          className="w-full h-full object-cover"
          loading="eager"
          {...{ fetchpriority: "high" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-dark via-slate-dark/95 to-slate-dark/75" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          {/* Institutional Accreditation Badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber/10 border border-amber/30 rounded-md mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <Shield className="w-4 h-4 text-amber" />
            <span className="text-amber text-xs sm:text-sm font-semibold tracking-wide uppercase">
              ISO 9001:2015 Certified • Established 2019
            </span>
          </div>

          {/* Core Headline */}
          <h1
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-foreground leading-[0.95] mb-6 animate-fade-up uppercase tracking-tight"
            style={{ animationDelay: "0.2s" }}
          >
            BUILDING THE <span className="text-gradient">FUTURE</span>
            <br />
            WITH EXCELLENCE
          </h1>

          {/* Verified Supporting Statement */}
          <p
            className="text-base sm:text-lg lg:text-xl text-foreground/80 max-w-2xl mb-8 leading-relaxed animate-fade-up font-normal"
            style={{ animationDelay: "0.3s" }}
          >
            {siteConfig.description}
          </p>

          {/* Institutional CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button asChild variant="hero" size="xl" className="px-8 font-semibold tracking-wider uppercase">
              <Link to="/projects">
                View Our Projects
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl" className="px-8 font-semibold tracking-wider uppercase">
              <Link to="/capabilities">
                Explore Capabilities
              </Link>
            </Button>
          </div>

          {/* Verified Metrics Grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border/40 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-4 h-4 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-foreground font-bold">30+</span>
              </div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Projects Completed</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-foreground font-bold">10+</span>
              </div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Team Members</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-foreground font-bold">6+</span>
              </div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Years Experience</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FileCheck className="w-4 h-4 text-amber" />
                <span className="font-display text-3xl sm:text-4xl text-foreground font-bold">₹3Cr+</span>
              </div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Total Project Value</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
