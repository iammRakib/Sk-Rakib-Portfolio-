"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Project, ProjectCategory } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import {
  CareerOSVisual,
  VirtualOfficeVisual,
  SpendWiseVisual,
  PolarMissionVisual,
  SchoolGuardVisual,
  EdufyVisual,
  YachVisual,
} from "@/components/home/ProjectVisuals";

interface WorkListProps {
  projects: Project[];
}

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Enterprise SaaS",
  "Agentic Systems",
  "Full-Stack Product",
  "Frontend & Design",
  "Quality Assurance",
];

function renderProjectVisual(slug: string) {
  switch (slug) {
    case "careeros":
      return <CareerOSVisual />;
    case "virtual-office":
      return <VirtualOfficeVisual />;
    case "spendwise":
      return <SpendWiseVisual />;
    case "polar-mission":
      return <PolarMissionVisual />;
    case "school-guard":
      return <SchoolGuardVisual />;
    case "edufy-next":
      return <EdufyVisual />;
    case "yach":
      return <YachVisual />;
    default:
      return null;
  }
}

export function WorkList({ projects }: WorkListProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-6">
        <span className="font-mono text-xs text-ink-faint uppercase mr-2">
          Filter:
        </span>
        {categories.map((cat) => {
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
          const isActive = selectedCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all select-none border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
                isActive
                  ? "bg-ink text-canvas border-ink font-semibold"
                  : "bg-surface text-ink-muted border-hairline hover:border-hairline-strong hover:text-ink"
              )}
            >
              <span>{cat}</span>
              <span className="ml-1.5 opacity-60 text-[10px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="p-6 sm:p-8 bg-surface/40 border border-hairline flex flex-col justify-between hover:border-hairline-strong transition-all group"
          >
            <div className="space-y-6">
              {/* Meta Bar */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-ink-faint">
                    {`${project.number} //`}
                  </span>
                  <Badge
                    variant={
                      project.status === "In Progress"
                        ? "status-in-progress"
                        : "outline"
                    }
                  >
                    {project.status === "In Progress"
                      ? "In Progress"
                      : project.category}
                  </Badge>
                </div>
                <span className="font-mono text-xs text-ink-faint">
                  {project.timeline}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl text-ink font-normal group-hover:text-ink-muted transition-colors">
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h2>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {project.tagline}
                </p>
              </div>

              {/* Rich Visual Component Centerpiece */}
              <div className="border border-hairline overflow-hidden shadow-sm">
                {renderProjectVisual(project.slug)}
              </div>

              {/* Summary */}
              <p className="text-sm text-ink-muted font-light leading-relaxed">
                {project.summary}
              </p>

              {/* Highlights List */}
              <ul className="space-y-1.5 text-xs text-ink-muted font-light border-t border-hairline pt-4">
                {project.highlights.slice(0, 3).map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-ink font-mono text-[10px] mt-0.5">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-canvas text-[11px] font-mono text-ink-muted border border-hairline"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="pt-6 border-t border-hairline mt-8 flex items-center justify-between">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink font-semibold"
              >
                <span>View Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-4 text-xs font-mono">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.isPrivateRepo && (
                  <span className="text-ink-faint text-[11px]">
                    Private Codebase
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
