import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "virtual-office",
    number: "01",
    title: "VirtualOffice",
    tagline: "Multi-Module Enterprise SaaS Architecture",
    clientOrContext: "Kyptronix LLP",
    category: "Enterprise SaaS",
    status: "Completed",
    isFeatured: true,
    role: "Full Stack Developer Intern",
    teamContext:
      "Engineered client-facing features, module workflows, and integrated backend APIs within the wider Kyptronix LLP engineering team.",
    timeline: "2026",
    technologies: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "WebSockets",
      "RESTful APIs",
      "Playwright",
      "Figma",
    ],
    summary:
      "Enterprise multi-tenant platform delivering mission-critical operational workflows across Healthcare and Accounting verticals with strict role-based access control.",
    highlights: [
      "Healthcare Vertical: Architected end-to-end doctor-patient consultation pipelines, digital prescription uploads, and medical records management.",
      "Telemedicine Integration: Implemented video-calling room functionality connecting practitioners and patients in real time.",
      "Accounting Vertical: Built role-specific workflows for Business Owners, Accountants, Employees, and Admins reflecting US business practices.",
      "Tablet & Responsive Engineering: Developed specialized multi-breakpoint drawer and desktop layouts for seamless usability on tablet devices.",
      "API & Database Integration: Built Express endpoints and MongoDB schemas enforcing tenant data isolation.",
    ],
    architecture: {
      summary:
        "Modular MERN architecture separating domain-specific verticals while sharing unified authentication and responsive shell infrastructure.",
      layers: [
        {
          name: "Frontend Layer",
          details:
            "React 19 single-page application with responsive drawer shells, role-based views, and real-time state synchronization.",
        },
        {
          name: "API & Middleware",
          details:
            "Express.js REST APIs with JWT authentication, role guards, multipart file upload pipelines, and audit logging.",
        },
        {
          name: "Database Layer",
          details:
            "MongoDB with tenant-scoped collections, schema validations, and relational document references.",
        },
      ],
    },
    challenges: [
      {
        title: "Multi-Role State Isolation",
        description:
          "Enforcing distinct operational permissions between Business Owners, Accountants, and Employees without code duplication across vertical modules.",
      },
      {
        title: "Medical Report File Handling",
        description:
          "Building secure multipart upload handlers with strict MIME validation and patient-specific retrieval guards.",
      },
    ],
  },
  {
    slug: "careeros",
    number: "02",
    title: "CareerOS v2",
    tagline: "Agentic Career Copilot & Candidate Workflow Platform",
    clientOrContext: "Independent Engineering Initiative",
    category: "Agentic Systems",
    status: "In Progress",
    isFeatured: true,
    role: "Lead Full-Stack Architect",
    timeline: "2026 – Active Development",
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Express.js",
      "MongoDB Atlas",
      "Zod",
      "AES-256-GCM",
      "Vitest",
      "Playwright",
    ],
    summary:
      "An active, human-in-the-loop agentic platform architected to eliminate candidate fatigue across the entire job search lifecycle: Find → Score → Tailor → Approve → Apply → Log → Track.",
    highlights: [
      "TypeScript Monorepo: Orchestrated via npm workspaces separating web app, REST API, database layer, and worker boundaries.",
      "Security Infrastructure: Implemented token encryption at rest using AES-256-GCM with unique IVs, plus HMAC-signed single-use OAuth state tokens.",
      "Application Tracker: Real MongoDB persistence with strict state machines and comprehensive audit event tracking.",
      "Human-in-the-Loop Approvals: Review and comparison workspace ensuring candidates inspect tailored resumes and cover letters before submission.",
      "Defensive Test Safety: 192 unit/integration tests with automated database protection guards preventing accidental test teardown of production data.",
    ],
    isPrivateRepo: true,
    statusBreakdown: {
      implemented: [
        "Next.js 14 web client with dark editorial interface (Tracker, Approvals, Jobs, Settings)",
        "Express 4 API server with Pino logging, health checks, and graceful shutdown",
        "Mongoose 8 database layer with AES-256-GCM encrypted token storage",
        "Zod validation across all domain schemas and transfer objects",
        "Application state machine with immutable audit trail and status transitions",
        "HMAC-signed CSRF defense and single-use OAuth state lifecycle",
        "192 passing unit/integration tests and 8 passing Playwright browser tests",
      ],
      inProgressOrMocked: [
        "Live Google OAuth synchronization (infrastructure complete; production credentials pending)",
        "Live LLM extraction (currently operating on regex-based deterministic mock provider)",
        "Live job board ingestion (currently using mock provider registry)",
        "Automated browser submissions (currently assisted manual adapter)",
      ],
    },
    architecture: {
      summary:
        "Monorepo isolating candidate-facing UI, secure API gateway, encrypted persistence layer, and future worker queues.",
      layers: [
        {
          name: "Client (apps/web)",
          details:
            "Next.js 14 App Router UI providing dashboard metrics, application timelines, and side-by-side diff comparisons.",
        },
        {
          name: "API Gateway (apps/api)",
          details:
            "Express REST server with Helmet security headers, Pino structured logging, and fail-closed authentication middleware.",
        },
        {
          name: "Persistence & Crypto (packages/database)",
          details:
            "MongoDB Atlas connection with AES-256-GCM field encryption and strict database protection guards.",
        },
      ],
    },
  },
  {
    slug: "spendwise",
    number: "03",
    title: "SpendWise",
    tagline: "Full-Stack Personal Financial Management Platform",
    clientOrContext: "Personal Product",
    category: "Full-Stack Product",
    status: "Completed",
    isFeatured: true,
    role: "Sole Creator & Full-Stack Developer",
    timeline: "August 2025",
    technologies: [
      "Vanilla JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT",
      "bcrypt",
      "Tailwind CSS",
      "HTML5",
    ],
    summary:
      "A complete full-stack financial tracking application featuring JWT authentication, user-level data isolation, category management, and dynamic spending analytics.",
    highlights: [
      "Stateless Authentication: Built secure signup and login pipelines with bcrypt password hashing and JSON Web Tokens.",
      "Per-User Data Isolation: Guaranteed complete privacy with tenant-scoped MongoDB queries preventing cross-user data leakage.",
      "CRUD Operations: Engineered RESTful endpoints for adding, updating, filtering, and deleting categorized transactions.",
      "Visual Financial Insights: Implemented an analytics dashboard with interactive category-distribution visualizations.",
      "Cross-Browser Responsive UI: Engineered clean CSS and JavaScript interfaces optimized for desktop and mobile devices.",
    ],
    repoUrl: "https://github.com/iammRakib/SpendWise-Expense-Tracker-",
    architecture: {
      summary:
        "Classic client-server architecture with an Express REST API backend and a responsive vanilla JavaScript frontend.",
      layers: [
        {
          name: "Frontend Client",
          details:
            "Responsive dashboard interface built with semantic HTML5, modern CSS, and JavaScript fetch client.",
        },
        {
          name: "Backend Service",
          details:
            "Node.js and Express REST API enforcing JWT token verification and input sanitization.",
        },
        {
          name: "Database Layer",
          details:
            "MongoDB Atlas cluster with indexed transaction records and per-user aggregation pipelines.",
        },
      ],
    },
  },
  {
    slug: "polar-mission",
    number: "04",
    title: "Polar Mission",
    tagline: "Defense Technology Intelligence Platform",
    clientOrContext: "Client Engagement",
    category: "Frontend & Design",
    status: "Completed",
    isFeatured: false,
    role: "Frontend Developer (UI Fidelity & Implementation)",
    timeline: "2026",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS v4",
      "Figma",
      "Lucide React",
      "Axios",
    ],
    summary:
      "High-fidelity frontend engineering translating complex Figma design systems into a clean, responsive intelligence platform.",
    highlights: [
      "Figma-to-Code Fidelity: Implemented layouts, typography hierarchies, and dark intelligence aesthetics with pixel-level precision.",
      "Component Architecture: Engineered reusable atomic UI library across Home, Insights, Taxonomy, Methodology, and Article pages.",
      "Visual Consistency: Maintained strict color contrast, custom typography scales, and responsive grid alignment.",
      "Navigation & Accessibility: Built structured header and drawer navigation accessible across viewports.",
    ],
    liveUrl: "https://polarmission.io",
  },
  {
    slug: "edufy-next",
    number: "05",
    title: "Edufy-next",
    tagline: "Educational Platform UI/UX & Administrative Portal",
    clientOrContext: "Platform Enhancement",
    category: "Full-Stack Product",
    status: "Completed",
    isFeatured: false,
    role: "UI/UX & Frontend Developer",
    timeline: "2025",
    technologies: [
      "Next.js (App Router)",
      "React",
      "CSS Modules",
      "Node.js",
      "Responsive Web Design",
    ],
    summary:
      "Substantial UI/UX overhaul and dedicated administrative interface implementation for an existing Next.js educational platform.",
    highlights: [
      "UI/UX Overhaul: Modernized existing course catalog and program overview pages for improved candidate enrollment.",
      "Admin Interface: Built a dedicated `/admin` control room with course management and applicant record tables.",
      "Responsive Polish: Refined layout structures across mobile, tablet, and widescreen breakpoints.",
    ],
  },
  {
    slug: "school-guard",
    number: "06",
    title: "School Guard",
    tagline: "Campus Security & Visitor Management System",
    clientOrContext: "Client Project",
    category: "Frontend & Design",
    status: "Completed",
    isFeatured: false,
    role: "UI/UX Developer",
    timeline: "2026",
    technologies: ["JavaScript", "HTML5", "CSS3", "Vite", "UI/UX Design"],
    summary:
      "Engineered and enhanced user interfaces for visitor check-in kiosks, dismissal notifications, and campus security oversight.",
    highlights: [
      "Check-in Kiosk UI: Streamlined the visitor sign-in workflow for touchscreen terminal usability.",
      "Notification Flows: Designed high-visibility alert states for emergency and dismissal protocols.",
      "Administrative Overview: Enhanced daily visitor logging and badge printing preview layouts.",
    ],
  },
  {
    slug: "yach",
    number: "07",
    title: "YACH",
    tagline: "Yacht Booking & Operations System QA",
    clientOrContext: "Client Platform",
    category: "Quality Assurance",
    status: "Completed",
    isFeatured: false,
    role: "Functionality & Quality Assurance Tester",
    timeline: "2026",
    technologies: [
      "Manual Website Testing",
      "Cross-Browser QA",
      "Bug Tracking",
      "E2E Verification",
    ],
    summary:
      "Systematic functional verification and quality identification across customer reservation and administrative scheduling workflows.",
    highlights: [
      "Functional Verification: Executed rigorous scenario-based testing across booking funnels and payment flows.",
      "Defect Reporting: Documented edge-case usability flaws and layout discrepancies for development team triage.",
      "Cross-Device Validation: Verified behavioral consistency across iOS Safari, Android Chrome, and desktop browsers.",
    ],
  },
];

