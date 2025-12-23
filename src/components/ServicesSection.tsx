import { Droplets, Route, HardHat, Building2, Wrench } from "lucide-react";

const services = [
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
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber font-medium uppercase tracking-widest text-sm">What We Do</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mt-4 mb-6">
            OUR SERVICES
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive construction solutions tailored to meet your unique project requirements with excellence and precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-card rounded-lg border border-border hover:border-amber/50 hover:shadow-card transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-amber/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent-gradient transition-all duration-300">
                <service.icon className="w-7 h-7 text-amber group-hover:text-slate-dark transition-colors duration-300" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
