import { Experience, Education, Credential, Award, SkillCategory } from "@/lib/types";

export const experiences: Experience[] = [
  {
    company: "Kyptronix LLP",
    role: "Full Stack Developer Intern",
    period: "August 3, 2026 – Present",
    location: "Kolkata, India",
    workMode: "Onsite",
    summary:
      "Engineering frontend interfaces, backend APIs, and server-side business logic for client-oriented multi-module SaaS products across healthcare, accounting, education, and security domains.",
    responsibilities: [
      "Engineered end-to-end features connecting responsive UI components to Node.js/Express REST APIs and MongoDB databases.",
      "Implemented role-based business workflows with granular permissions for enterprise users.",
      "Improved UI/UX, usability, and responsive layouts, including dedicated tablet drawer experiences for multi-module SaaS clients.",
      "Conducted testing, debugging, and performance enhancements across shared client codebases.",
    ],
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "WebSockets",
      "REST APIs",
      "Figma",
    ],
  },
  {
    company: "Zoblik International",
    role: "JavaScript Intern",
    period: "September 2025 – January/February 2026",
    location: "Remote / Hybrid",
    workMode: "Internship",
    award: "Star Performer Award",
    summary:
      "Engineered responsive web interfaces across 3+ client-facing projects with focus on RESTful API integration, cross-browser compatibility, and mobile-first design.",
    responsibilities: [
      "Developed responsive user interfaces in JavaScript across multiple production client deliverables.",
      "Integrated RESTful backend endpoints and validated cross-browser compatibility across Chrome, Firefox, and Safari on desktop and mobile viewports.",
      "Maintained version control and feature isolation across concurrent Git branches.",
      "Honored with the Star Performer Award by the CEO & Founder for consistent delivery and high-quality implementation.",
    ],
    technologies: [
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Git / GitHub",
      "Cross-Browser QA",
    ],
  },
];

export const educationList: Education[] = [
  {
    institution: "Seacom Engineering College (MAKAUT)",
    degree: "B.Tech in Computer Science & Engineering",
    period: "August 2023 – Present",
    location: "Howrah, West Bengal",
    notes: "Core coursework in Data Structures, Algorithms, Database Management Systems, and Web Engineering.",
  },
  {
    institution: "Maria's Day School (MDS)",
    degree: "Higher Secondary (ISC) & Secondary (ICSE)",
    period: "Graduated",
    location: "Howrah, West Bengal",
    notes: "Focus in Science and Computer Science.",
  },
];

export const credentials: Credential[] = [
  {
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta / Coursera",
    status: "Completed",
    year: "Verified",
  },
  {
    title: "30 Days of Coding Program",
    issuer: "Technical Challenge Program",
    status: "Completed",
    year: "Verified",
  },
];

export const awards: Award[] = [
  {
    title: "Star Performer Award",
    organization: "Zoblik International",
    year: "2026",
    detail:
      "Awarded by CEO & Founder for high-quality feature delivery and frontend engineering across client initiatives.",
  },
  {
    title: "Runner-Up — ByteBlitz 2.0",
    organization: "Inter-Institute Coding Competition",
    year: "2024",
    detail:
      "Secured 2nd place in competitive algorithmic problem solving and speed implementation.",
  },
  {
    title: "Smart India Hackathon (SIH) Participant",
    organization: "Ministry of Education / Government of India",
    year: "2023",
    detail:
      "Collaborated on national-level problem statements addressing real-world software challenges.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages & Fundamentals",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Java (DSA & Algorithms)",
      "HTML5 (Semantic Web)",
      "CSS3 (Modern Layouts)",
      "SQL",
    ],
  },
  {
    name: "Frontend Architecture",
    skills: [
      "Next.js (App Router)",
      "React 19",
      "Tailwind CSS v4",
      "Redux Toolkit",
      "Responsive & Mobile-First",
      "Figma-to-Code Fidelity",
    ],
  },
  {
    name: "Backend & Systems",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Design",
      "JWT Authentication & bcrypt",
      "WebSockets (Real-Time)",
      "Role-Based Access Control (RBAC)",
    ],
  },
  {
    name: "Databases & Persistence",
    skills: [
      "MongoDB & Mongoose",
      "PostgreSQL",
      "Supabase",
      "Schema Design & Indexing",
    ],
  },
  {
    name: "Engineering Tooling & QA",
    skills: [
      "Git & GitHub Workflows",
      "Playwright (E2E Testing)",
      "Jest (Unit Testing)",
      "Postman",
      "Turbopack / Next Build",
      "Linux / macOS CLI",
    ],
  },
];

