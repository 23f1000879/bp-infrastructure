import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Capabilities", path: "/capabilities" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-dark/95 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-amber rounded-sm p-1"
          >
            <div className="w-10 h-10 bg-amber flex items-center justify-center rounded-sm transition-transform group-hover:scale-105">
              <span className="font-display text-2xl text-slate-dark font-bold">BP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl text-foreground tracking-wider leading-none">
                B P INFRASTRUCTURE
              </span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase mt-0.5">
                Civil Engineering & Construction
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors font-medium tracking-wide text-sm focus:outline-none focus:text-amber ${
                    isActive
                      ? "text-amber font-semibold"
                      : "text-foreground/80 hover:text-amber"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* CTA & Phone */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 text-foreground/90 hover:text-amber transition-colors text-sm font-semibold"
            >
              <Phone className="w-4 h-4 text-amber" />
              <span>{siteConfig.phone}</span>
            </a>
            <Button
              asChild
              variant="hero"
              size="default"
              className="font-medium tracking-wide text-sm uppercase px-6"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden text-foreground p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-amber"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-border/40 animate-fade-in bg-slate-dark">
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `transition-colors font-medium text-base py-2 px-2 rounded-md ${
                      isActive
                        ? "text-amber font-semibold bg-amber/10"
                        : "text-foreground/90 hover:text-amber"
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4 border-t border-border/40 flex flex-col gap-4">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-center gap-2 text-amber font-semibold px-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>{siteConfig.phone}</span>
                </a>
                <Button
                  asChild
                  variant="hero"
                  size="lg"
                  className="w-full text-center font-medium uppercase"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
