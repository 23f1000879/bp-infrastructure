import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-gradient rounded-sm flex items-center justify-center">
                <span className="font-display text-xl text-slate-dark font-bold">BP</span>
              </div>
              <span className="font-display text-xl text-primary-foreground">B P INFRASTRUCTURE</span>
            </div>
            <p className="text-primary-foreground/60 mb-6 leading-relaxed">
              Building excellence since 2019. We transform visions into reality with quality construction solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-amber hover:text-slate-dark transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-amber hover:text-slate-dark transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-amber hover:text-slate-dark transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-amber hover:text-slate-dark transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-primary-foreground mb-6">QUICK LINKS</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg text-primary-foreground mb-6">SERVICES</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Commercial Construction
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Residential Projects
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Industrial Facilities
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Infrastructure
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/60 hover:text-amber transition-colors">
                  Renovation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">© 2024 B P Infrastructure. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-primary-foreground/50 hover:text-amber transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-primary-foreground/50 hover:text-amber transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-primary-foreground/50 hover:text-amber transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
