import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";

const links = [
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/capabilities" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const linkClass = "inline-flex items-center min-h-11 hover:text-white hover:underline underline-offset-4";

const Footer = () => (
  <footer className="bg-ink text-slate-300 border-t border-slate-600">
    <div className="wrap grid gap-10 py-16 md:grid-cols-12">
      <div className="md:col-span-6">
        <p className="text-2xl font-bold tracking-[-0.02em] text-white">B P Infrastructure</p>
        <p className="mt-3 max-w-[28rem] leading-relaxed">
          Reservoirs, roads and civil works across Rajasthan. ISO 9001:2015 certified, established 2019.
        </p>
      </div>
      <nav className="md:col-span-2" aria-label="Footer">
        <ul>
          {links.map((link) => (
            <li key={link.path}>
              <Link to={link.path} className={linkClass}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <address className="md:col-span-4 not-italic">
        <a href={`tel:${siteConfig.phoneRaw}`} className={linkClass}>
          {siteConfig.phone}
        </a>
        <br />
        <a href={`mailto:${siteConfig.email}`} className={linkClass}>
          {siteConfig.email}
        </a>
        <p className="mt-2 leading-relaxed">{siteConfig.address.full}</p>
      </address>
    </div>
    <div className="wrap pb-10 text-sm">© {new Date().getFullYear()} B P Infrastructure. All rights reserved.</div>
  </footer>
);

export default Footer;
