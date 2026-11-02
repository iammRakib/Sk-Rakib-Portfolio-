"use client";

import { useState } from "react";
import { ArrowRight, Layers, LayoutGrid, RotateCcw } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function ProjectCardStack() {
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");
  const [resetKey, setResetKey] = useState(0);

  // Focus on top 6 verified projects
  const featuredProjects = projects.slice(0, 6);

  // Distinctive editorial rotations and offsets matching Reference 1 & 2
  const cardTransforms = [
    { rotation: -2.5, offset: { x: 0, y: 0 }, zIndex: 10, width: "md:w-[560px]" },
    { rotation: 3.5, offset: { x: 40, y: -20 }, zIndex: 20, width: "md:w-[540px]" },
    { rotation: -4.0, offset: { x: -30, y: 10 }, zIndex: 15, width: "md:w-[520px]" },
    { rotation: 2.0, offset: { x: 20, y: -10 }, zIndex: 25, width: "md:w-[550px]" },
    { rotation: -3.0, offset: { x: -20, y: 20 }, zIndex: 18, width: "md:w-[530px]" },
    { rotation: 4.5, offset: { x: 30, y: -15 }, zIndex: 22, width: "md:w-[540px]" },
  ];

  return (
    <section className="relative py-20 md:py-32 bg-canvas border-b border-hairline overflow-hidden">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-hairline">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
              <span className="w-2 h-2 rounded-full bg-lime border border-ink/40" />
              <span>01 // Selected Systems</span>
              <span className="text-ink-faint">/</span>
              <span>Interactive Portfolio Stack</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight uppercase">
              Featured Work
            </h2>
            <p className="text-sm md:text-base text-ink-muted max-w-xl font-light leading-relaxed">
              Resilient full-stack applications, enterprise SaaS modules, and agentic workflows.
              Interact by dragging, hovering, or inspecting individual architecture case studies.
            </p>
          </div>

          {/* Controls: Mode Switch & Reset */}
          <div className="flex items-center gap-3">
            <div className="inline-flex p-1 bg-surface border border-hairline font-mono text-xs">
              <button
                type="button"
                onClick={() => setViewMode("stack")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                  viewMode === "stack"
                    ? "bg-ink text-canvas font-medium shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Editorial Stack</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                  viewMode === "grid"
                    ? "bg-ink text-canvas font-medium shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Structured Grid</span>
              </button>
            </div>

            {viewMode === "stack" && (
              <button
                type="button"
                onClick={() => setResetKey((k) => k + 1)}
                className="p-2 bg-surface hover:bg-surface-hover border border-hairline text-ink transition-colors"
                title="Reset card positions"
                aria-label="Reset card positions"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Display: Stack View vs Grid View */}
        {viewMode === "stack" ? (
          <div
            key={resetKey}
            className="relative py-12 md:py-20 min-h-[640px] md:min-h-[850px] flex items-center justify-center perspective-[1400px]"
          >
            {/* Ambient Background Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-5">
              <span className="font-sans font-black text-[22vw] text-ink leading-none tracking-tighter uppercase">
                SYSTEMS
              </span>
            </div>

            {/* Editorial Staggered Floating Cards (Desktop Stack, Mobile Clean Stack) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-14 w-full relative z-10">
              {featuredProjects.map((project, idx) => {
                const config = cardTransforms[idx % cardTransforms.length];
                return (
                  <div
                    key={project.slug}
                    className={`w-full transition-transform duration-300 ${
                      idx % 2 === 1 ? "md:translate-y-16" : ""
                    }`}
                  >
                    <ProjectCard
                      project={project}
                      index={idx}
                      rotation={config.rotation}
                      className="w-full shadow-2xl"
                      isDraggable={true}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Grid View Mode */
          <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <div key={project.slug} className="w-full">
                <ProjectCard
                  project={project}
                  index={idx}
                  rotation={0}
                  isDraggable={false}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        )}

        {/* Bottom Archive Navigation Link */}
        <div className="mt-16 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="text-ink-muted">
            Displaying 6 of {projects.length} verified engineering systems
          </div>

          <Button href="/work" variant="primary" className="gap-2">
            <span>Explore Complete Work Archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

