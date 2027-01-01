export interface Project {
  id: string;
  title: string;
  category: "Water Infrastructure" | "Road Construction";
  location: string;
  client?: string; // Requires human verification for per-project assignment
  /** File name in src/assets/responsive, without the width. */
  photo: string;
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
    photo: "project-water-1",
    description: "Water management infrastructure and reservoir facility construction.",
    featured: true,
  },
  {
    id: "water-reservoir-bikaner-2",
    title: "Water Reservoir Project",
    category: "Water Infrastructure",
    location: "Bikaner District",
    photo: "project-water-2",
    description: "Water containment and storage reservoir project in Bikaner District.",
    featured: true,
  },
  {
    id: "rural-road-rajasthan",
    title: "Rural Road Construction",
    category: "Road Construction",
    location: "Rajasthan",
    photo: "project-water-3",
    description: "Rural road construction project executed in Rajasthan region.",
    featured: true,
  },
  {
    id: "reservoir-development-bikaner-region",
    title: "Reservoir Development, Bikaner Region",
    category: "Water Infrastructure",
    location: "Bikaner Region",
    photo: "project-water-4",
    description: "Water resource infrastructure and reservoir development in Bikaner Region.",
    featured: true,
  },
  {
    id: "reservoir-development-bikaner-district",
    title: "Reservoir Development, Bikaner District",
    category: "Water Infrastructure",
    location: "Bikaner District",
    photo: "project-road-1",
    description: "Water conservation and reservoir development structure in Bikaner District.",
    featured: false,
  },
  {
    id: "reservoir-development-rajasthan",
    title: "Reservoir Development, Rajasthan",
    category: "Water Infrastructure",
    location: "Rajasthan",
    photo: "project-road-2",
    description: "Reservoir development project constructed in Rajasthan.",
    featured: false,
  },
  {
    id: "road-infrastructure-bikaner",
    title: "Road Infrastructure",
    category: "Road Construction",
    location: "Bikaner Region",
    photo: "project-road-3",
    description: "Road construction and infrastructure project in Bikaner Region.",
    featured: true,
  },
];

/** A project that is known to exist. Use projects.find for ids from the address bar. */
export const getProject = (id: string) => {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
};
