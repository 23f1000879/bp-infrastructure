import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const links = [
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/capabilities" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWide = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  const enquire = (
    <Button asChild variant="hero" size="lg" className="px-6">
      {pathname === "/" ? (
        <a href="#enquiry" onClick={() => setOpen(false)}>
          Discuss your project
        </a>
      ) : (
        <Link to="/contact">Discuss your project</Link>
      )}
    </Button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "bg-background border-border" : `border-transparent ${pathname === "/" ? "" : "bg-background"}`
      }`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 rounded-sm" aria-label="B P Infrastructure, home">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-base font-extrabold tracking-tight text-amber">
            BP
          </span>
          <span className="text-lg font-bold tracking-[-0.02em]">B P Infrastructure</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `py-2 font-medium underline-offset-8 decoration-2 decoration-amber hover:underline ${isActive ? "underline" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href={`tel:${siteConfig.phoneRaw}`} className="hidden xl:flex items-center gap-2 font-medium hover:underline underline-offset-8">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {siteConfig.phone}
          </a>
          {enquire}
        </div>

        <button
          type="button"
          className="lg:hidden grid h-11 w-11 -mr-2 place-items-center rounded-md"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden h-[calc(100dvh-4.5rem)] overflow-y-auto bg-background">
          <nav className="wrap flex flex-col pb-10" aria-label="Main">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `border-b border-border py-5 text-3xl font-bold tracking-[-0.03em] ${
                    isActive ? "underline decoration-amber decoration-4 underline-offset-8" : ""
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="mt-8 grid gap-3">
              {enquire}
              <Button asChild variant="heroOutline" size="lg">
                <a href={`tel:${siteConfig.phoneRaw}`}>
                  <Phone aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
