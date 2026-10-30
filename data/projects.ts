import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "careeros",
    number: "01",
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
    problemAndContext:
      "Modern job searching involves fragmented platforms, repetitive manual applications, and loss of visibility once a resume is submitted. CareerOS v2 addresses candidate burnout by orchestrating an end-to-end pipeline where automation assists with discovery and tracking while requiring human verification before any application is dispatched.",
    highlights: [
      "TypeScript Monorepo: Orchestrated via npm workspaces separating web app, REST API, database layer, and worker boundaries.",
      "Security Infrastructure: Implemented token encryption at rest using AES-256-GCM with unique IVs, plus HMAC-signed single-use OAuth state tokens.",
      "Application Tracker: Real MongoDB persistence with strict state machines and comprehensive audit event tracking.",
      "Human-in-the-Loop Approvals: Review and comparison workspace ensuring candidates inspect tailored resumes and cover letters before submission.",
      "Defensive Test Safety: 192 unit/integration tests with automated database protection guards preventing accidental test teardown of production data.",
    ],
    keyDeliverables: [
      {
        title: "Deterministic State Machine",
        description:
          "Engineered a rigorous transition model (Discovered → Scored → Tailored → Approved → Applied → Tracked) with immutable audit events.",
      },
      {
        title: "Defensive Token Cryptography",
        description:
          "Built AES-256-GCM field encryption handlers ensuring third-party access tokens and refresh tokens are encrypted at rest with unique initialization vectors.",
      },
      {
        title: "Test Teardown Guards",
        description:
          "Implemented `assertTestDatabaseSafety` in the test runner to strictly abort if a drop command targets non-test databases.",
      },
      {
        title: "Unified Zod Schemas",
        description:
          "Shared type-safe validation contracts across API request bodies, query params, and database schemas in `packages/shared`.",
      },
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
    challenges: [
      {
        title: "Preventing Accidental Test Teardowns",
        description:
          "Automated teardown scripts in early integration phases risked touching the development database. Implemented strict runtime checks throwing fatal errors if `NODE_ENV` or DB name deviates from `careeros_v2_test`.",
      },
      {
        title: "Port Conflict on macOS",
        description:
          "macOS Monterey+ reserves port 5000 for AirPlay Receiver. Hardened the API default to port 5001 with clear health-check diagnostics.",
      },
    ],
    roadmap: [
      "Configure Google Cloud OAuth credentials for read-only Gmail ingestion",
      "Replace deterministic regex mock with Gemini API live structured extraction",
      "Implement Greenhouse and Lever job board feed scrapers",
      "Build isolated Playwright automation worker for assisted application submissions",
    ],
  },
  {
    slug: "virtual-office",
    number: "02",
    title: "VirtualOffice",
    tagline: "Multi-Module Enterprise SaaS Architecture",
    clientOrContext: "Kyptronix LLP",
    category: "Enterprise SaaS",
    status: "Completed",
    isFeatured: true,
    role: "Full Stack Developer Intern",
    teamContext:
      "Engineered client-facing features, module workflows, and integrated backend APIs within the wider Kyptronix LLP engineering team. Not responsible for overall product ownership or legacy core infrastructure.",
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
    problemAndContext:
      "Enterprise clients required specialized operational modules capable of serving distinct vertical domains while sharing unified authentication, real-time notifications, and responsive tablet-friendly shells.",
    coverImage: "/images/virtual-office-tablet.png",
    screenshots: [
      {
        src: "/images/virtual-office-tablet.png",
        caption:
          "Responsive navigation drawer on tablet viewports (768px - 1024px), providing seamless module switching between Healthcare and Accounting.",
      },
      {
        src: "/images/virtual-office-desktop.png",
        caption:
          "Desktop administrative shell illustrating unified role views and module status overviews.",
      },
    ],
    highlights: [
      "Healthcare Vertical: Architected end-to-end doctor-patient consultation pipelines, digital prescription uploads, and medical records management.",
      "Telemedicine Integration: Implemented video-calling room functionality connecting practitioners and patients in real time.",
      "Accounting Vertical: Built role-specific workflows for Business Owners, Accountants, Employees, and Admins reflecting US business practices.",
      "Tablet & Responsive Engineering: Developed specialized multi-breakpoint drawer and desktop layouts for seamless usability on tablet devices.",
      "API & Database Integration: Built Express endpoints and MongoDB schemas enforcing tenant data isolation.",
    ],
    keyDeliverables: [
      {
        title: "Doctor-Patient Scheduling & Records",
        description:
          "Developed full-stack consultation booking pipelines, patient file uploads with MIME-type validation, and doctor prescription attachments.",
      },
      {
        title: "Telemedicine Video Rooms",
        description:
          "Integrated WebRTC/telemedicine video-consultation interfaces enabling encrypted remote doctor-patient appointments.",
      },
      {
        title: "US Accounting Workflows",
        description:
          "Built role-based views for Business Owners (overview), Accountants (adjustments and ledger entries), and Employees (expense submission).",
      },
      {
        title: "Tablet Drawer Architecture",
        description:
          "Created an iPad-optimized responsive navigation drawer that operates fluidly across 768px, 834px, and 1024px touch devices.",
      },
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
    problemAndContext:
      "Built as an independent engineering project to master stateless authentication, database aggregation pipelines, and responsive data visualization from scratch without relying on heavy frontend frameworks.",
    highlights: [
      "Stateless Authentication: Built secure signup and login pipelines with bcrypt password hashing and JSON Web Tokens.",
      "Per-User Data Isolation: Guaranteed complete privacy with tenant-scoped MongoDB queries preventing cross-user data leakage.",
      "CRUD Operations: Engineered RESTful endpoints for adding, updating, filtering, and deleting categorized transactions.",
      "Visual Financial Insights: Implemented an analytics dashboard with interactive category-distribution visualizations.",
      "Cross-Browser Responsive UI: Engineered clean CSS and JavaScript interfaces optimized for desktop and mobile devices.",
    ],
    keyDeliverables: [
      {
        title: "Stateless JWT Auth Flow",
        description:
          "Complete user authentication cycle featuring bcrypt salted password hashing (10 rounds) and token-based protected API routes.",
      },
      {
        title: "MongoDB Aggregation Analytics",
        description:
          "Constructed server-side aggregation pipelines to group expenses by category and calculate percentage distributions on demand.",
      },
      {
        title: "Date-Range & Category Filtering",
        description:
          "Dynamic querying allowing users to isolate spending by custom date windows and expense classifications.",
      },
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
    challenges: [
      {
        title: "Strict Tenant Isolation Without ORM Abstraction",
        description:
          "Ensured that every single database query implicitly matches `userId` extracted from verified JWT tokens, preventing unauthorized record access.",
      },
    ],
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
    problemAndContext:
      "The client required an editorial defense technology intelligence portal reflecting strict visual discipline, dark intelligence styling, and exact typography matching detailed Figma specifications.",
    highlights: [
      "Figma-to-Code Fidelity: Implemented layouts, typography hierarchies, and dark intelligence aesthetics with pixel-level precision.",
      "Component Architecture: Engineered reusable atomic UI library across Home, Insights, Taxonomy, Methodology, and Article pages.",
      "Visual Consistency: Maintained strict color contrast, custom typography scales, and responsive grid alignment.",
      "Navigation & Accessibility: Built structured header and drawer navigation accessible across viewports.",
    ],
    keyDeliverables: [
      {
        title: "Complete Page Implementations",
        description:
          "Implemented Home, Insights, Taxonomy, Methodology, Articles, ArticleDetails, and Legal page layouts from Figma.",
      },
      {
        title: "Tailwind CSS v4 Styling System",
        description:
          "Adopted Tailwind CSS v4 with custom color themes, monospaced metadata scales, and responsive breakpoints.",
      },
      {
        title: "Reusable Design System",
        description:
          "Created modular atomic elements (Cards, Buttons, Badges, Search Bars, Interceptors) ensuring UI consistency across routes.",
      },
    ],
    liveUrl: "https://polarmission.io",
    challenges: [
      {
        title: "Figma Typography Alignment",
        description:
          "Matching precise letter spacing, line height ratios, and monospace tabular numbers across variable display resolutions.",
      },
    ],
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
    problemAndContext:
      "The existing educational website required modernization of course discovery flows and the creation of an internal administrative portal for staff to oversee program applications and enrollment metrics.",
    highlights: [
      "UI/UX Overhaul: Modernized existing course catalog and program overview pages for improved candidate enrollment.",
      "Admin Interface: Built a dedicated `/admin` control room with course management and applicant record tables.",
      "Responsive Polish: Refined layout structures across mobile, tablet, and widescreen breakpoints.",
    ],
    keyDeliverables: [
      {
        title: "Admin Management Control Room",
        description:
          "Engineered a dedicated `/admin` suite with course listings, student registration tables, and scholarship applicant review.",
      },
      {
        title: "Catalog UX Modernization",
        description:
          "Redesigned the bootcamp and program pages to provide clear curriculum breakdowns, schedules, and tuition transparently.",
      },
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
    problemAndContext:
      "Campus security personnel and school visitors required a streamlined, intuitive interface that could be operated quickly on touch kiosks without confusion during peak morning and dismissal hours.",
    coverImage: "/images/school-guard-kiosk.jpg",
    screenshots: [
      {
        src: "/images/school-guard-kiosk.jpg",
        caption:
          "Touchscreen check-in kiosk flow allowing fast visitor credential verification.",
      },
      {
        src: "/images/school-guard-visitor.jpg",
        caption:
          "Security oversight dashboard displaying daily visitor logs, badge issuance, and check-out status.",
      },
    ],
    highlights: [
      "Check-in Kiosk UI: Streamlined the visitor sign-in workflow for touchscreen terminal usability.",
      "Notification Flows: Designed high-visibility alert states for emergency and dismissal protocols.",
      "Administrative Overview: Enhanced daily visitor logging and badge printing preview layouts.",
    ],
    keyDeliverables: [
      {
        title: "Touchscreen Kiosk Flow",
        description:
          "Designed and implemented high-contrast, large-target touch controls for visitor sign-in and photo badge capture.",
      },
      {
        title: "Dismissal Alert System",
        description:
          "Built color-coded notification banners and sound alerts for pickup, hall passes, and emergency dismissal protocols.",
      },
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
    problemAndContext:
      "Prior to production rollout, the platform required thorough quality assurance to identify booking collision edge cases, calendar sync delays, and payment flow anomalies across diverse mobile and desktop devices.",
    highlights: [
      "Functional Verification: Executed rigorous scenario-based testing across booking funnels and payment flows.",
      "Defect Reporting: Documented edge-case usability flaws and layout discrepancies for development team triage.",
      "Cross-Device Validation: Verified behavioral consistency across iOS Safari, Android Chrome, and desktop browsers.",
    ],
    keyDeliverables: [
      {
        title: "Booking Funnel Audit",
        description:
          "Tested reservation forms, date/time conflict detection, and multi-passenger registration flows under simulated concurrency.",
      },
      {
        title: "Cross-Device Defect Isolation",
        description:
          "Identified and cataloged responsiveness quirks, date-picker rendering bugs on iOS Safari, and touch event propagation issues.",
      },
    ],
  },
];
