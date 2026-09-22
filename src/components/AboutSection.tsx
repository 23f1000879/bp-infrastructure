import { CheckCircle2, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-[#111722] text-white border-t border-b border-border/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
              Company Overview
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mt-2 mb-6 tracking-wide leading-tight">
              ABOUT <span className="text-amber">B P INFRASTRUCTURE</span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
              Established in 2019, B P Infrastructure operates in civil engineering and infrastructure development.
              Based in Desalsar Bhatiyan, Nokha (Bikaner), the firm delivers specialized water reservoir construction,
              road projects, and public utilities across Rajasthan with uncompromising quality standards.
            </p>

            {/* Location & Accreditation Box */}
            <div className="p-4 bg-[#161D29] border border-border/60 rounded-md mb-8 flex items-start gap-3 shadow-sm">
              <MapPin className="w-5 h-5 text-amber shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-amber uppercase tracking-wider">Headquarters & Region</h3>
                <p className="text-white text-sm font-medium mt-0.5">{siteConfig.address.full}</p>
              </div>
            </div>

            {/* Key Features List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {siteConfig.certifications.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-amber shrink-0 mt-1" />
                  <span className="text-slate-200 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Verified Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-[#161D29] p-8 rounded-md border border-border/60 text-center shadow-sm hover:border-amber/80 transition-colors">
              <span className="font-display text-5xl lg:text-6xl text-amber font-bold block">6+</span>
              <p className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wider mt-2">
                Years in Industry
              </p>
            </div>
            <div className="bg-[#161D29] p-8 rounded-md border border-border/60 text-center shadow-sm hover:border-amber/80 transition-colors">
              <span className="font-display text-5xl lg:text-6xl text-amber font-bold block">30+</span>
              <p className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wider mt-2">
                Projects Delivered
              </p>
            </div>
            <div className="bg-[#161D29] p-8 rounded-md border border-border/60 text-center shadow-sm hover:border-amber/80 transition-colors">
              <span className="font-display text-5xl lg:text-6xl text-amber font-bold block">95%</span>
              <p className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wider mt-2">
                Client Satisfaction
              </p>
            </div>
            <div className="bg-[#161D29] p-8 rounded-md border border-border/60 text-center shadow-sm hover:border-amber/80 transition-colors">
              <span className="font-display text-5xl lg:text-6xl text-amber font-bold block">₹3Cr+</span>
              <p className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wider mt-2">
                Total Project Value
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
