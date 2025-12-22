import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-slate-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div>
            <span className="text-amber font-medium uppercase tracking-widest text-sm">Get In Touch</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-primary-foreground mt-4 mb-6">
              LET'S BUILD
              <br />
              TOGETHER
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-md">
              Ready to start your next project? Contact us for a free consultation and let's bring your vision to life.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h4 className="text-primary-foreground font-medium mb-1">Call Us</h4>
                  <p className="text-primary-foreground/60">+91 7014941599</p>
                  <h4 className="text-primary-foreground font-medium mb-1">Whatsapp Us</h4>
                  <p className="text-primary-foreground/60">+91 9414195422</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h4 className="text-primary-foreground font-medium mb-1">Email Us</h4>
                  <p className="text-primary-foreground/60">rameshwarlal5422@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h4 className="text-primary-foreground font-medium mb-1">Visit Us</h4>
                  <p className="text-primary-foreground/60">Near thakurji ka mandir, Village Desalsar Bhatiyan</p>
                  <p className="text-primary-foreground/60">Nokha, Bikaner, Rajasthan 334803</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h4 className="text-primary-foreground font-medium mb-1">Working Hours</h4>
                  <p className="text-primary-foreground/60">Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p className="text-primary-foreground/60">Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-card rounded-lg p-8 shadow-card">
            <h3 className="font-display text-2xl text-foreground mb-6">REQUEST A QUOTE</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Full Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-amber transition-colors"
                  />
                </div>
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-amber transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-amber transition-colors"
                />
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Project Type</label>
                <select className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-amber transition-colors text-foreground">
                  <option value="">Select a project type</option>
                  <option value="commercial">Commercial Construction</option>
                  <option value="residential">Residential Project</option>
                  <option value="industrial">Industrial Facility</option>
                  <option value="infrastructure">Infrastructure Development</option>
                  <option value="renovation">Renovation & Restoration</option>
                </select>
              </div>
              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Project Details</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-amber transition-colors resize-none"
                />
              </div>
              <Button variant="hero" size="lg" className="w-full">
                Submit Request
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
