import { Building2, Home, Factory, Truck, HardHat, Wrench } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description: "From office buildings to retail complexes, we deliver commercial spaces that inspire productivity and success.",
  },
  {
    icon: Home,
    title: "Residential Projects",
    description: "Building dream homes with precision craftsmanship and attention to every detail that matters to you.",
  },
  {
    icon: Factory,
    title: "Industrial Facilities",
    description: "Specialized industrial construction including warehouses, manufacturing plants, and logistics centers.",
  },
  {
    icon: Truck,
    title: "Infrastructure Development",
    description: "Roads, bridges, and essential infrastructure projects that connect communities and drive growth.",
  },
  {
    icon: HardHat,
    title: "Project Management",
    description: "End-to-end project oversight ensuring timelines, budgets, and quality standards are always met.",
  },
  {
    icon: Wrench,
    title: "Renovation & Restoration",
    description: "Breathing new life into existing structures with expert renovation and restoration services.",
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
