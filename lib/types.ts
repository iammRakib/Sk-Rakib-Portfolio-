export type ProjectCategory =
  | "Enterprise SaaS"
  | "Agentic Systems"
  | "Full-Stack Product"
  | "Frontend & Design"
  | "Quality Assurance";

export type ProjectStatus = "Completed" | "In Progress";

export interface ProjectArchitectureLayer {
  name: string;
  details: string;
}

export interface ProjectStatusBreakdown {
  implemented: string[];
  inProgressOrMocked: string[];
}

export interface ProjectChallenge {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  number: string; // e.g. "01", "02"
  title: string;
  tagline: string;
  clientOrContext: string;
  category: ProjectCategory;
  status: ProjectStatus;
  isFeatured: boolean; // featured on homepage trio
  role: string;
  teamContext?: string; // explicit distinction of personal vs team scope
  timeline: string;
  technologies: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  isPrivateRepo?: boolean;
  coverImage?: string; // e.g. "/images/projects/careeros.png"
  image?: string; // optional alias for coverImage
  screenshots?: { src: string; caption: string }[];
  architecture?: {
    summary: string;
    layers: ProjectArchitectureLayer[];
  };
  statusBreakdown?: ProjectStatusBreakdown;
  challenges?: ProjectChallenge[];
  problemAndContext?: string;
  keyDeliverables?: { title: string; description: string }[];
  roadmap?: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  workMode: string;
  award?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  notes?: string;
}

export interface Credential {
  title: string;
  issuer: string;
  status: "Completed" | "In Progress";
  year: string;
}

export interface Award {
  title: string;
  organization: string;
  year: string;
  detail: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface LabExperiment {
  id: string;
  title: string;
  tag: string;
  description: string;
  status: "Interactive" | "Preview";
}

export interface SiteConfig {
  name: string;
  role: string;
  pronouns: string;
  bio: string;
  shortBio: string;
  location: string;
  timezone: string;
  email: string;
  socials: {
    github: string;
    linkedin: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
}

