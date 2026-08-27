import { siteConfig } from "@/config/site";
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-dark border-t border-border/40 py-16 text-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber flex items-center justify-center rounded-sm">
                <span className="font-display text-2xl text-slate-dark font-bold">BP</span>
              </div>
              <span className="font-display text-2xl text-foreground tracking-wider">
                B P INFRASTRUCTURE
              </span>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <div className="text-xs text-amber font-semibold uppercase tracking-wider">
              ISO 9001:2015 Certified • Established 2019
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-lg text-foreground tracking-wide mb-4">NAVIGATION</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-amber transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-amber transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber transition-colors">
                  Official Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="font-display text-lg text-foreground tracking-wide mb-4">CORE CAPABILITIES</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Water Reservoir Construction
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Road & Highway Construction
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Project Oversight & Management
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Infrastructure Development
                </Link>
              </li>
              <li>
                <Link to="/capabilities" className="hover:text-amber transition-colors">
                  Renovation & Restoration
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Office Contact */}
          <div>
            <h3 className="font-display text-lg text-foreground tracking-wide mb-4">OFFICE CONTACT</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber shrink-0 mt-1" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber shrink-0" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-amber transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-amber transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} B P Infrastructure. All rights reserved.</p>
          <p className="text-[11px] font-medium text-muted-foreground/80">
            Desalsar Bhatiyan, Nokha, Bikaner, Rajasthan 334803
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
