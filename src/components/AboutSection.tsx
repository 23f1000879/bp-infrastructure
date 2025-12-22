import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "ISO 9001:2015 Certified Quality Management",
  "Advanced Safety Protocols & OSHA Compliance",
  "Sustainable & Green Building Practices",
  "State-of-the-Art Equipment & Technology",
  "Experienced Team of 10+ Professionals",
  "On-Time & On-Budget Project Delivery",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-amber font-medium uppercase tracking-widest text-sm">About Us</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mt-4 mb-6">
              WHY CHOOSE
              <br />
              <span className="text-gradient">B P INFRASTRUCTURE</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              For nearly Seven Years, B P Infrastructure has been at the forefront of construction excellence. We
              combine traditional craftsmanship with cutting-edge technology to deliver projects that stand the test of
              time.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-amber flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              Learn More About Us
            </Button>
          </div>

          {/* Right - Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-dark p-8 rounded-lg text-center">
              <span className="font-display text-5xl lg:text-6xl text-amber">6+</span>
              <p className="text-primary-foreground/70 mt-2">Years in Industry</p>
            </div>
            <div className="bg-slate-dark p-8 rounded-lg text-center">
              <span className="font-display text-5xl lg:text-6xl text-amber">50+</span>
              <p className="text-primary-foreground/70 mt-2">Projects Delivered</p>
            </div>
            <div className="bg-slate-dark p-8 rounded-lg text-center">
              <span className="font-display text-5xl lg:text-6xl text-amber">95%</span>
              <p className="text-primary-foreground/70 mt-2">Client Satisfaction</p>
            </div>
            <div className="bg-slate-dark p-8 rounded-lg text-center">
              <span className="font-display text-5xl lg:text-6xl text-amber">₹1Cr+</span>
              <p className="text-primary-foreground/70 mt-2">Total Project Value</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
