import projectWater1 from "@/assets/project-water-1.webp";
import projectWater2 from "@/assets/project-water-2.webp";
import projectWater3 from "@/assets/project-water-3.webp";
import projectWater4 from "@/assets/project-water-4.webp";
import projectRoad1 from "@/assets/project-road-1.webp";
import projectRoad2 from "@/assets/project-road-2.webp";
import projectRoad3 from "@/assets/project-road-3.webp";

export interface Project {
  id: string;
  title: string;
  category: "Water Infrastructure" | "Road Construction";
  location: string;
  client?: string; // Requires human verification for per-project assignment
  image: string;
  description?: string;
  featured?: boolean;
}

export const projectCategories = [
  "All",
  "Water Infrastructure",
  "Road Construction",
] as const;

export const projects: Project[] = [
  {
    id: "water-reservoir-bikaner-1",
    title: "Water Reservoir Construction",
    category: "Water Infrastructure",
    location: "Bikaner District",
    image: projectWater1,
    description: "Water management infrastructure and reservoir facility construction.",
    featured: true,
  },
  {
    id: "water-reservoir-bikaner-2",
    title: "Water Reservoir Project",
    category: "Water Infrastructure",
    location: "Bikaner District",
    image: projectWater2,
    description: "Water containment and storage reservoir project in Bikaner District.",
    featured: true,
  },
  {
    id: "rural-road-rajasthan",
    title: "Rural Road Construction",
    category: "Road Construction",
    location: "Rajasthan",
    image: projectWater3,
    description: "Rural road construction project executed in Rajasthan region.",
    featured: true,
  },
  {
    id: "reservoir-development-bikaner-region",
    title: "Reservoir Development — Bikaner Region",
    category: "Water Infrastructure",
    location: "Bikaner Region",
    image: projectWater4,
    description: "Water resource infrastructure and reservoir development in Bikaner Region.",
    featured: true,
  },
  {
    id: "reservoir-development-bikaner-district",
    title: "Reservoir Development — Bikaner District",
    category: "Water Infrastructure",
    location: "Bikaner District",
    image: projectRoad1,
    description: "Water conservation and reservoir development structure in Bikaner District.",
    featured: false,
  },
  {
    id: "reservoir-development-rajasthan",
    title: "Reservoir Development — Rajasthan",
    category: "Water Infrastructure",
    location: "Rajasthan",
    image: projectRoad2,
    description: "Reservoir development project constructed in Rajasthan.",
    featured: false,
  },
  {
    id: "road-infrastructure-bikaner",
    title: "Road Infrastructure",
    category: "Road Construction",
    location: "Bikaner Region",
    image: projectRoad3,
    description: "Road construction and infrastructure project in Bikaner Region.",
    featured: true,
  },
];
