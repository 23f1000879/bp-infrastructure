import { Droplets, Route, HardHat, Building2, Wrench } from "lucide-react";

const capabilities = [
  {
    icon: Droplets,
    title: "Water Reservoir Construction",
    description: "Specialized in constructing water reservoirs, tanks, and water management infrastructure for government projects.",
  },
  {
    icon: Route,
    title: "Road Construction",
    description: "Building durable roads and highways that connect communities, meeting all government specifications and standards.",
  },
  {
    icon: HardHat,
    title: "Project Management",
    description: "End-to-end project oversight ensuring timelines, budgets, and government quality standards are always met.",
  },
  {
    icon: Building2,
    title: "Infrastructure Development",
    description: "Comprehensive infrastructure projects including bridges, drainage systems, and public utilities development.",
  },
  {
    icon: Wrench,
    title: "Renovation & Restoration",
    description: "Expert renovation and restoration of government buildings, heritage structures, and public facilities.",
  },
];

const ServicesSection = () => {
  return (
    <section id="capabilities" className="py-24 bg-[#F7F8FA] border-t border-b border-[#D9DEE5]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#D9DEE5] pb-8">
          <div>
            <span className="text-amber font-semibold uppercase tracking-widest text-xs sm:text-sm">
              Engineering Expertise
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#111722] mt-2 tracking-wide">
              CORE CAPABILITIES
            </h2>
          </div>
          <p className="text-[#6B7280] text-base max-w-lg leading-relaxed font-normal">
            Comprehensive construction solutions tailored to meet project requirements with technical precision and safety.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="group p-8 bg-white rounded-md border border-[#D9DEE5] hover:border-amber/80 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-amber/10 border border-amber/30 rounded-md flex items-center justify-center mb-6 group-hover:bg-amber transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-amber group-hover:text-[#111722] transition-colors duration-300" />
                </div>
                <h3 className="font-display text-2xl text-[#111722] mb-3 tracking-wide">{item.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-auto pt-6 border-t border-[#E5E7EB] flex items-center text-xs font-semibold text-amber uppercase tracking-wider">
                <span>Verified Core Field</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
