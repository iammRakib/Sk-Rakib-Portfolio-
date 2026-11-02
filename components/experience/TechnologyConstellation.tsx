"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Server,
  Database,
  Shield,
  Layers,
  Terminal,
  Cpu,
  Compass,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";

interface TechnologyNode {
  id: string;
  name: string;
  category: "Language & Runtime" | "Frontend Architecture" | "Backend & Persistence" | "Security & Quality";
  ring: "core" | "inner" | "outer";
  angle: number; // degrees
  radius: number; // px from center on desktop
  icon: typeof Code2;
  context: string;
  projects: string[];
  metrics: string;
}

const TECHNOLOGIES: TechnologyNode[] = [
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language & Runtime",
    ring: "core",
    angle: 0,
    radius: 90,
    icon: Code2,
    context:
      "Strict typing across full-stack monorepos, shared Zod schemas in `packages/shared`, and end-to-end compile-time contract enforcement.",
    projects: ["CareerOS v2", "VirtualOffice", "Edufy-next"],
    metrics: "100% strict type safety across packages",
  },
  {
    id: "nextjs",
    name: "Next.js 14+",
    category: "Frontend Architecture",
    ring: "core",
    angle: 72,
    radius: 110,
    icon: Layers,
    context:
      "App Router architecture, React Server Components (RSC), Partial Prerendering (PPR), streaming SSR, and optimized client boundaries.",
    projects: ["Portfolio", "Edufy-next", "CareerOS v2"],
    metrics: "Static + PPR hybrid compilation",
  },
  {
    id: "react",
    name: "React 19",
    category: "Frontend Architecture",
    ring: "core",
    angle: 144,
    radius: 95,
    icon: Cpu,
    context:
      "Concurrent rendering primitives, motion integration, custom state hooks, and component composition without unnecessary re-renders.",
    projects: ["Polar Mission", "VirtualOffice", "SpendWise"],
    metrics: "Zero hydration mismatch architecture",
  },
  {
    id: "express",
    name: "Node.js & Express",
    category: "Backend & Persistence",
    ring: "core",
    angle: 216,
    radius: 115,
    icon: Server,
    context:
      "RESTful API design, Helmet headers, Pino structured logging, fail-closed auth guards, and defensive graceful shutdown handlers.",
    projects: ["CareerOS v2", "VirtualOffice", "SpendWise"],
    metrics: "Production-grade micro-services",
  },
  {
    id: "mongodb",
    name: "MongoDB Atlas",
    category: "Backend & Persistence",
    ring: "core",
    angle: 288,
    radius: 100,
    icon: Database,
    context:
      "Aggregation pipelines for category analytics, indexed queries, isolated per-user tenant boundaries, and strict schema validation.",
    projects: ["SpendWise", "CareerOS v2"],
    metrics: "Per-user tenant isolation",
  },
  {
    id: "crypto",
    name: "AES-256-GCM Cryptography",
    category: "Security & Quality",
    ring: "inner",
    angle: 35,
    radius: 200,
    icon: Shield,
    context:
      "Field-level encryption at rest for third-party access tokens and refresh tokens with unique initialization vectors and HMAC state signatures.",
    projects: ["CareerOS v2"],
    metrics: "Authenticated encryption at rest",
  },
  {
    id: "playwright",
    name: "Playwright & Vitest",
    category: "Security & Quality",
    ring: "inner",
    angle: 125,
    radius: 210,
    icon: CheckCircle2,
    context:
      "192 unit and integration tests with defensive database teardown guards preventing accidental drop commands on non-test environments.",
    projects: ["CareerOS v2", "Portfolio", "YACH"],
    metrics: "192 tests with teardown guards",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS v4",
    category: "Frontend Architecture",
    ring: "inner",
    angle: 220,
    radius: 195,
    icon: Compass,
    context:
      "Design-system tokenization, CSS custom properties, responsive fluid typography, and dark/light contrast ratios exceeding WCAG AAA standards.",
    projects: ["Polar Mission", "Portfolio", "Edufy-next"],
    metrics: "Figma-to-code design fidelity",
  },
  {
    id: "docker",
    name: "Docker & Containers",
    category: "Language & Runtime",
    ring: "outer",
    angle: 310,
    radius: 205,
    icon: Terminal,
    context:
      "Reproducible developer environments, isolated test runners, and multi-stage container builds for microservice deployment.",
    projects: ["VirtualOffice", "CareerOS v2"],
    metrics: "Reproducible container runtimes",
  },
];

export function TechnologyConstellation() {
  const [selectedTech, setSelectedTech] = useState<TechnologyNode>(TECHNOLOGIES[0]);

  return (
    <section className="relative py-24 md:py-36 bg-canvas border-b border-hairline overflow-hidden">
      <Container size="wide">
        {/* Section Header */}
        <div className="space-y-3 pb-12 border-b border-hairline">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-lime border border-ink/40" />
            <span>02 // Systems & Stack</span>
            <span className="text-ink-faint">/</span>
            <span>Interactive Constellation</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight uppercase">
            Technology Matrix
          </h2>
          <p className="text-sm md:text-base text-ink-muted max-w-xl font-light leading-relaxed">
            Architectural technologies deployed across production SaaS, agentic monorepos, and
            defensive test suites. Select any node to inspect real implementation context.
          </p>
        </div>

        {/* Spatial Constellation Canvas + Inspection Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-center">
          {/* Left: Spatial Orbital Constellation (Desktop & Tablet) */}
          <div className="lg:col-span-7 relative min-h-[440px] sm:min-h-[520px] md:min-h-[580px] flex items-center justify-center bg-surface/30 border border-hairline p-6 shadow-inner overflow-hidden">
            {/* SVG Background Orbital Rings */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none stroke-hairline-strong/30"
              viewBox="0 0 600 600"
              fill="none"
            >
              {/* Concentric Orbital Rings */}
              <circle cx="300" cy="300" r="105" strokeDasharray="3 3" />
              <circle cx="300" cy="300" r="205" strokeDasharray="4 4" />
              <circle cx="300" cy="300" r="280" strokeDasharray="2 4" opacity="0.4" />

              {/* Center Crosshairs */}
              <line x1="300" y1="20" x2="300" y2="580" strokeDasharray="2 4" opacity="0.3" />
              <line x1="20" y1="300" x2="580" y2="300" strokeDasharray="2 4" opacity="0.3" />

              {/* Ray connecting center to active node */}
              {selectedTech && (
                <line
                  x1="300"
                  y1="300"
                  x2={300 + Math.round(selectedTech.radius * Math.cos((selectedTech.angle * Math.PI) / 180) * 10) / 10}
                  y2={300 + Math.round(selectedTech.radius * Math.sin((selectedTech.angle * Math.PI) / 180) * 10) / 10}
                  stroke="#191919"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
              )}
            </svg>

            {/* Central Monolithic Node */}
            <div className="relative z-10 w-20 h-20 rounded-full bg-ink text-canvas border-2 border-lime flex flex-col items-center justify-center font-mono text-[10px] shadow-2xl select-none">
              <span className="text-lime font-bold">CORE</span>
              <span className="text-[9px] text-canvas/70 tracking-widest">SYSTEMS</span>
            </div>

            {/* Orbiting Technology Nodes */}
            {TECHNOLOGIES.map((tech) => {
              const isSelected = selectedTech.id === tech.id;
              // Calculate Cartesian coordinates from angle & radius (rounded to eliminate SSR hydration jitter)
              const rad = (tech.angle * Math.PI) / 180;
              const x = Math.round(tech.radius * Math.cos(rad) * 10) / 10;
              const y = Math.round(tech.radius * Math.sin(rad) * 10) / 10;

              const Icon = tech.icon;

              return (
                <motion.button
                  key={tech.id}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  className={`absolute z-20 flex items-center gap-2 px-3 py-2 border transition-all duration-300 font-mono text-xs select-none shadow-md ${
                    isSelected
                      ? "bg-ink text-canvas border-lime shadow-[0_0_15px_rgba(217,255,67,0.3)] ring-2 ring-lime/40"
                      : "bg-surface hover:bg-surface-hover text-ink border-hairline hover:border-ink"
                  }`}
                  aria-label={`Inspect ${tech.name} implementation details`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isSelected ? "text-lime" : "text-ink-muted"
                    }`}
                  />
                  <span className="font-semibold tracking-tight">{tech.name}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Architectural Detail Inspector Panel */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTech.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="p-8 bg-surface border border-hairline shadow-lg space-y-6 font-mono text-xs"
              >
                {/* Tech Header */}
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-ink-muted uppercase tracking-widest">
                      {selectedTech.category}
                    </span>
                    <h3 className="font-sans font-bold text-3xl text-ink tracking-tight">
                      {selectedTech.name}
                    </h3>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-ink text-canvas flex items-center justify-center">
                    <selectedTech.icon className="w-5 h-5 text-lime" />
                  </div>
                </div>

                {/* Verified Factual Application Context */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-ink font-semibold block">
                    Architectural Application:
                  </span>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed font-light">
                    {selectedTech.context}
                  </p>
                </div>

                {/* Metric Badge */}
                <div className="p-3 bg-canvas border border-hairline flex items-center justify-between">
                  <span className="text-ink-muted text-[11px]">System Metric:</span>
                  <span className="text-ink font-bold text-[11px] text-right">
                    {selectedTech.metrics}
                  </span>
                </div>

                {/* Verified Project Deployments */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-ink font-semibold block">
                    Deployed in Projects:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedTech.projects.map((proj) => (
                      <span
                        key={proj}
                        className="px-2.5 py-1 bg-surface-hover border border-hairline-strong text-ink font-semibold text-[11px]"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Selection Grid for Mobile / Non-spatial navigation */}
                <div className="pt-4 border-t border-hairline">
                  <span className="text-[10px] text-ink-faint uppercase tracking-wider block mb-2">
                    Quick Selector:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TECHNOLOGIES.map((tech) => (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => setSelectedTech(tech)}
                        className={`px-2 py-0.5 text-[10px] border transition-colors ${
                          selectedTech.id === tech.id
                            ? "bg-ink text-canvas border-ink"
                            : "bg-canvas text-ink-muted border-hairline hover:text-ink hover:border-ink"
                        }`}
                      >
                        {tech.name}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

