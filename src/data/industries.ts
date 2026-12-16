export interface IndustryNode {
  slug: string;
  name: string;
  shortLabel: string;
  ring: "inner" | "outer";
  angleDeg: number;
  featured?: boolean;
  icon:
    | "roofing"
    | "plumbing"
    | "electrical"
    | "hvac"
    | "kitchen-bath"
    | "remodeling"
    | "solar"
    | "painting";
}

export const INDUSTRY_NODES: IndustryNode[] = [
  {
    slug: "roofing",
    name: "Roofing Contractors",
    shortLabel: "Roofers",
    ring: "outer",
    angleDeg: -58,
    featured: true,
    icon: "roofing",
  },
  {
    slug: "plumbing",
    name: "Plumbing Contractors",
    shortLabel: "Plumbers",
    ring: "outer",
    angleDeg: 18,
    featured: true,
    icon: "plumbing",
  },
  {
    slug: "electrical",
    name: "Electrical Contractors",
    shortLabel: "Electricians",
    ring: "outer",
    angleDeg: 98,
    featured: true,
    icon: "electrical",
  },
  {
    slug: "hvac",
    name: "HVAC Contractors",
    shortLabel: "HVAC",
    ring: "outer",
    angleDeg: 175,
    featured: true,
    icon: "hvac",
  },
  {
    slug: "solar-exterior",
    name: "Solar & Exterior",
    shortLabel: "Solar",
    ring: "outer",
    angleDeg: -135,
    featured: false,
    icon: "solar",
  },
  {
    slug: "kitchen-bath",
    name: "Kitchen & Bath Remodeling",
    shortLabel: "Kitchen & Bath",
    ring: "inner",
    angleDeg: -22,
    featured: true,
    icon: "kitchen-bath",
  },
  {
    slug: "general-remodeling",
    name: "General Remodelers",
    shortLabel: "Remodelers",
    ring: "inner",
    angleDeg: 105,
    featured: true,
    icon: "remodeling",
  },
  {
    slug: "painting-flooring",
    name: "Painting & Flooring",
    shortLabel: "Painting",
    ring: "inner",
    angleDeg: 225,
    featured: false,
    icon: "painting",
  },
];
