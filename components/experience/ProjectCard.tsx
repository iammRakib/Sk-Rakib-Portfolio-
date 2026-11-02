"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Lock, ExternalLink } from "lucide-react";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import {
  CareerOSVisual,
  VirtualOfficeVisual,
  SpendWiseVisual,
  PolarMissionVisual,
  SchoolGuardVisual,
  EdufyVisual,
  YachVisual,
} from "@/components/home/ProjectVisuals";

interface ProjectCardProps {
  project: Project;
  index: number;
  rotation?: number;
  className?: string;
  isDraggable?: boolean;
}

export function ProjectCard({
  project,
  index,
  rotation = 0,
  className = "",
  isDraggable = true,
}: ProjectCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const renderProjectVisual = (slug: string) => {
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
  };

  return (
    <motion.article
      drag={isDraggable}
      dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      dragElastic={0.15}
      whileDrag={{ scale: 1.04, cursor: "grabbing", zIndex: 40 }}
      initial={{ opacity: 0, y: 30, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative bg-surface border border-hairline hover:border-ink transition-colors duration-300 shadow-xl overflow-hidden cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      {/* Top Broadsheet Header Annotation */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-hairline bg-surface-hover/50 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-ink tracking-widest">{`${project.number} //`}</span>
          <span className="text-ink-muted uppercase tracking-wider text-[11px] truncate max-w-[160px] sm:max-w-[220px]">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.status === "In Progress" ? (
            <Badge variant="lime" className="text-[10px] tracking-widest uppercase">
              In Progress
            </Badge>
          ) : (
            <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 bg-canvas border border-hairline text-ink">
              {project.status}
            </span>
          )}

          {project.isPrivateRepo && (
            <span
              className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted bg-surface px-2 py-0.5 border border-hairline"
              title="Private Monorepo Repository"
            >
              <Lock className="w-2.5 h-2.5 text-ink" />
              <span>Private Repository</span>
            </span>
          )}
        </div>
      </div>

      {/* Visual Workspace Canvas */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-ink/5 border-b border-hairline">
        {renderProjectVisual(project.slug)}

        {/* Ambient Corner Crosshairs */}
        <div className="absolute top-2 left-2 font-mono text-[9px] text-ink-faint pointer-events-none opacity-60">
          +
        </div>
        <div className="absolute top-2 right-2 font-mono text-[9px] text-ink-faint pointer-events-none opacity-60">
          +
        </div>
        <div className="absolute bottom-2 left-2 font-mono text-[9px] text-ink-faint pointer-events-none opacity-60">
          +
        </div>
        <div className="absolute bottom-2 right-2 font-mono text-[9px] text-ink-faint pointer-events-none opacity-60">
          +
        </div>
      </div>

      {/* Card Content & Details */}
      <div className="p-6 md:p-7 space-y-4 bg-canvas/60 backdrop-blur-sm">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-muted">
            {project.clientOrContext}
          </div>
          <h3 className="font-sans font-bold text-2xl md:text-3xl text-ink tracking-tight group-hover:text-ink transition-colors flex items-center justify-between gap-3">
            <span>{project.title}</span>
            <span className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center group-hover:bg-ink group-hover:text-canvas transition-all shrink-0">
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </h3>
        </div>

        <p className="text-sm text-ink-muted line-clamp-2 font-light leading-relaxed">
          {project.summary}
        </p>

        {project.slug === "virtual-office" && (
          <div className="text-[11px] font-mono text-ink-muted pt-1 border-t border-hairline/60">
            <span className="font-semibold text-ink">Personal Module Contributions:</span> Healthcare & accounting workflows, telemed video integration, and role-based controls.
          </div>
        )}

        {project.slug === "spendwise" && (
          <div className="text-[11px] font-mono text-ink-muted pt-1 border-t border-hairline/60">
            <span className="font-semibold text-ink">Full-Stack Personal Financial Management Platform</span> with per-user data isolation and aggregation analytics.
          </div>
        )}

        {/* Technical Stack Tags */}
        <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-ink-muted">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-surface border border-hairline text-ink"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-1.5 py-0.5 text-ink-faint">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Click Target */}
        <div className="pt-3 border-t border-hairline flex items-center justify-between font-mono text-xs">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-ink font-semibold hover:underline"
          >
            <span>Read Architecture Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {project.slug === "polar-mission" && (
            <a
              href="https://polarmission.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-ink underline"
            >
              <span>Visit polarmission.io</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

