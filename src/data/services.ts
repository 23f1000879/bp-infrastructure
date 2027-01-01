import { Building2, Droplets, HardHat, Route, Wrench, type LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "water",
    icon: Droplets,
    title: "Water Reservoir Construction",
    description: "Specialized in constructing water reservoirs, tanks, and water management infrastructure for government projects.",
  },
  {
    id: "road",
    icon: Route,
    title: "Road Construction",
    description: "Building durable roads and highways that connect communities, meeting all government specifications and standards.",
  },
  {
    id: "management",
    icon: HardHat,
    title: "Project Management",
    description: "End-to-end project oversight ensuring timelines, budgets, and government quality standards are always met.",
  },
  {
    id: "infrastructure",
    icon: Building2,
    title: "Infrastructure Development",
    description: "Comprehensive infrastructure projects including bridges, drainage systems, and public utilities development.",
  },
  {
    id: "renovation",
    icon: Wrench,
    title: "Renovation & Restoration",
    description: "Expert renovation and restoration of government buildings, heritage structures, and public facilities.",
  },
];

/** Options offered in the enquiry form. */
export const enquiryTypes = [
  { id: "water", label: "Water reservoir" },
  { id: "road", label: "Road" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "management", label: "Project management" },
  { id: "renovation", label: "Renovation" },
  { id: "general", label: "Something else" },
];
