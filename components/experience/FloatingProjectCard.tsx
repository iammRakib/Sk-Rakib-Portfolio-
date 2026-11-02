"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Lock, ExternalLink } from "lucide-react";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";

interface FloatingProjectCardProps {
  project: Project;
  isActive: boolean;
  isHovered?: boolean;
  onSelect?: () => void;
  isDragging: boolean;
  className?: string;
}

interface CardColorway {
  bg: string;
  text: string;
  mutedText: string;
  border: string;
  innerBorder: string;
  canvasBg: string;
  crosshairColor: string;
  accentBadge: string;
}

const COLORWAYS: Record<string, CardColorway> = {
  careeros: {
    bg: "bg-[#0E1015]",
    text: "text-white",
    mutedText: "text-zinc-400",
    border: "border-white/15 hover:border-lime/60",
    innerBorder: "border-white/10",
    canvasBg: "bg-black/50",
    crosshairColor: "text-lime/80",
    accentBadge: "bg-lime/15 text-lime border-lime/30",
  },
  "virtual-office": {
    bg: "bg-[#FFFFFF]", // Clean editorial white SaaS card (Reference Image 2)
    text: "text-ink",
    mutedText: "text-ink-muted",
    border: "border-ink/20 hover:border-cobalt",
    innerBorder: "border-ink/10",
    canvasBg: "bg-[#F4F2EC]",
    crosshairColor: "text-cobalt/80",
    accentBadge: "bg-cobalt/10 text-cobalt border-cobalt/30",
  },
  "school-guard": {
    bg: "bg-[#081226]", // Deep navy blue card (Reference Image 2)
    text: "text-white",
    mutedText: "text-slate-300",
    border: "border-blue-500/25 hover:border-amber-400/60",
    innerBorder: "border-blue-500/15",
    canvasBg: "bg-[#050C1A]/70",
    crosshairColor: "text-amber-400/80",
    accentBadge: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  },
  "polar-mission": {
    bg: "bg-[#0A0D14]", // Deep Arctic midnight card (Reference Image 2)
    text: "text-cyan-100",
    mutedText: "text-cyan-300/70",
    border: "border-cyan-500/25 hover:border-cyan-400/60",
    innerBorder: "border-cyan-500/15",
    canvasBg: "bg-[#050B11]/60",
    crosshairColor: "text-cyan-400/70",
    accentBadge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  },
  "edufy-next": {
    bg: "bg-[#FFFFFF]", // Crisp white educational platform card (Reference Image 2)
    text: "text-ink",
    mutedText: "text-ink-muted",
    border: "border-ink/20 hover:border-emerald-600",
    innerBorder: "border-ink/10",
    canvasBg: "bg-[#F3F6F4]",
    crosshairColor: "text-emerald-600/80",
    accentBadge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30",
  },
  spendwise: {
    bg: "bg-[#FFFFFF]",
    text: "text-ink",
    mutedText: "text-ink-muted",
    border: "border-ink/20 hover:border-ink",
    innerBorder: "border-ink/10",
    canvasBg: "bg-[#F3F1EC]",
    crosshairColor: "text-ink/60",
    accentBadge: "bg-ink/5 text-ink border-ink/20",
  },
  yach: {
    bg: "bg-[#080B09]",
    text: "text-emerald-100",
    mutedText: "text-emerald-400/70",
    border: "border-emerald-500/20 hover:border-emerald-400/60",
    innerBorder: "border-emerald-500/15",
    canvasBg: "bg-black/50",
    crosshairColor: "text-emerald-400/70",
    accentBadge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
};

const DEFAULT_COLORWAY: CardColorway = {
  bg: "bg-surface",
  text: "text-ink",
  mutedText: "text-ink-muted",
  border: "border-hairline hover:border-ink",
  innerBorder: "border-hairline",
  canvasBg: "bg-surface-hover",
  crosshairColor: "text-ink/60",
  accentBadge: "bg-canvas text-ink border-hairline",
};

export function FloatingProjectCard({
  project,
  isActive,
  isHovered = false,
  isDragging,
  className = "",
}: FloatingProjectCardProps) {
  const router = useRouter();
  const theme = COLORWAYS[project.slug] || DEFAULT_COLORWAY;
  const projectImage = project.coverImage || project.image;

  const handleCardClick = (e: React.MouseEvent) => {
    // If the click is inside an external link (like polarmission.io), let that handle it
    const target = e.target as HTMLElement | null;
    if (target?.closest("a[data-external='true']")) {
      return;
    }

    if (isDragging) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Direct client navigation
    router.push(`/work/${project.slug}`);
  };

  return (
    <article
      aria-label={`Project card for ${project.title}`}
      data-active={isActive ? "true" : "false"}
      onClick={handleCardClick}
      onDragStart={(e) => e.preventDefault()}
      className={`group relative w-[280px] sm:w-[310px] md:w-[340px] h-[480px] sm:h-[500px] md:h-[520px] rounded-2xl p-4 sm:p-5 flex flex-col justify-between border select-none cursor-pointer transition-shadow duration-300 ${
        theme.bg
      } ${theme.text} ${theme.border} ${
        isHovered
          ? "shadow-2xl shadow-black/50 ring-2 ring-white/60 z-30"
          : isActive
          ? "shadow-2xl shadow-black/35 ring-1 ring-white/30 z-30"
          : "shadow-xl shadow-black/15 opacity-90 hover:opacity-100 z-10"
      } ${className}`}
    >
      {/* Clickable Card Overlay Link for instant, semantic Next.js navigation */}
      <Link
        href={`/work/${project.slug}`}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onClick={(e) => {
          if (isDragging) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="absolute inset-0 z-20 rounded-2xl"
        aria-label={`Open case study for ${project.title}`}
        tabIndex={isActive ? 0 : -1}
      />

      {/* 1. Top Card Telemetry Header */}
      <div className="flex items-center justify-between font-mono text-[11px] pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-widest">{`${project.number} //`}</span>
          <span className={`uppercase tracking-wider truncate max-w-[140px] ${theme.mutedText}`}>
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {project.status === "In Progress" ? (
            <Badge variant="lime" className="text-[10px] tracking-widest uppercase py-0.5 px-2">
              In Progress
            </Badge>
          ) : (
            <span
              className={`text-[9px] uppercase font-mono tracking-wider px-2 py-0.5 border ${theme.accentBadge}`}
            >
              {project.status}
            </span>
          )}

          {project.isPrivateRepo && (
            <span
              className={`inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 border ${theme.accentBadge}`}
              title="Private Monorepo Repository"
            >
              <Lock className="w-2.5 h-2.5" />
              <span>Private Repository</span>
            </span>
          )}
        </div>
      </div>

      {/* 2. Image-Ready Artwork Region (Deliberate Blank Placeholder until future uploads) */}
      <div
        className={`relative w-full h-[230px] sm:h-[245px] rounded-xl overflow-hidden border ${theme.innerBorder} ${theme.canvasBg} flex flex-col justify-between p-3.5 my-3`}
      >
        {/* Support future dynamic image uploads seamlessly */}
        {projectImage ? (
          <Image
            src={projectImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 300px, 340px"
            className="object-cover object-center"
          />
        ) : (
          /* Deliberate Editorial Blueprint Canvas */
          <>
            {/* Top Registration Crosshairs */}
            <div className="flex items-center justify-between font-mono text-[10px] select-none">
              <span className={theme.crosshairColor}>+ 00.1</span>
              <span className={`text-[9px] uppercase tracking-widest ${theme.mutedText}`}>
                FIG. {project.number}
              </span>
              <span className={theme.crosshairColor}>+ 00.2</span>
            </div>

            {/* Central Architectural Grid Graphic & Telemetry Schematic */}
            <div className="relative flex flex-col items-center justify-center space-y-2 py-2">
              {/* Drafting reticle */}
              <div
                className={`w-11 h-11 rounded-full border border-dashed flex items-center justify-center transition-all duration-300 ${
                  isHovered ? "scale-110 border-solid " + theme.crosshairColor : theme.crosshairColor
                }`}
              >
                <div className="w-5 h-5 border flex items-center justify-center font-mono text-[9px] opacity-80">
                  {project.number}
                </div>
              </div>

              <div className="text-center font-mono text-[9px] tracking-widest uppercase opacity-75">
                <span>[ ASSET CANVAS // 16:10 ]</span>
              </div>

              {/* Project-Specific Architectural Blueprint Telemetry (Verified) */}
              <div className="w-full pt-1 px-1 flex flex-col items-center text-center font-mono text-[8px] tracking-wider opacity-85 leading-tight space-y-0.5">
                {project.slug === "careeros" && (
                  <>
                    <span className="text-lime/90 font-semibold">01 FIND → 02 TAILOR → 03 APPROVE → 04 TRACK</span>
                    <span className="opacity-70">AES-256-GCM · 192 UNIT &amp; 8 E2E TESTS</span>
                  </>
                )}
                {project.slug === "virtual-office" && (
                  <>
                    <span className="font-semibold text-cobalt">01 HEALTHCARE VERTICAL · 02 ACCOUNTING LEDGER</span>
                    <span className="opacity-75 text-ink">ROLE-BASED ACL · MULTI-TENANT SAAS</span>
                  </>
                )}
                {project.slug === "spendwise" && (
                  <>
                    <span className="font-semibold text-ink">PER-USER DATA ISOLATION · AES-256</span>
                    <span className="opacity-70 text-ink-muted">EXPRESS REST APIS · MONGO AGGREGATIONS</span>
                  </>
                )}
                {project.slug === "polar-mission" && (
                  <>
                    <span className="font-semibold text-cyan-300">ARCTIC BIODIVERSITY · CLS 0.0 LAYOUT</span>
                    <span className="opacity-75">FIGMA TOKENS · POLARMISSION.IO</span>
                  </>
                )}
                {project.slug === "school-guard" && (
                  <>
                    <span className="font-semibold text-amber-300">EMERGENCY BROADCAST BUS · WEBSOCKETS</span>
                    <span className="opacity-80 text-white">MULTI-CHANNEL DISPATCH · SUB-SECOND SLA</span>
                  </>
                )}
                {project.slug === "edufy-next" && (
                  <>
                    <span className="font-semibold text-emerald-700">NEXT.JS 14 APP ROUTER · RSC SHELL</span>
                    <span className="opacity-75 text-ink">ZOD VALIDATION · ROLE-BASED ACCESS</span>
                  </>
                )}
                {project.slug === "yach" && (
                  <>
                    <span className="font-semibold text-emerald-300">AST STATIC ANALYSIS · PRE-COMMIT HOOKS</span>
                    <span className="opacity-75">AUTOMATED CODE QUALITY GATE · SUB-100ms</span>
                  </>
                )}
              </div>
            </div>

            {/* Bottom Registration Crosshairs & Aspect Ratio */}
            <div className="flex items-center justify-between font-mono text-[9px] select-none opacity-60">
              <span className={theme.crosshairColor}>+</span>
              <span className="uppercase tracking-wider">RESERVED WORKSPACE</span>
              <span className={theme.crosshairColor}>+</span>
            </div>
          </>
        )}
      </div>

      {/* 3. Card Typography & Verified Metadata */}
      <div className="space-y-2 pt-1 font-mono text-xs">
        <div className="flex items-center justify-between">
          <span className={`text-[10px] uppercase tracking-widest truncate ${theme.mutedText}`}>
            {project.clientOrContext}
          </span>
          <span className={`text-[10px] ${theme.mutedText}`}>{project.timeline}</span>
        </div>

        <h3 className="font-sans font-bold text-xl sm:text-2xl tracking-tight flex items-center justify-between gap-2">
          <span className="truncate">{project.title}</span>
          <span
            className={`w-7 h-7 rounded-full border border-white/20 flex items-center justify-center shrink-0 transition-transform duration-300 ${
              isHovered ? "scale-110 bg-white/10" : "group-hover:scale-110"
            }`}
            aria-label={`Open case study for ${project.title}`}
          >
            <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isHovered ? "translate-x-0.5 -translate-y-0.5" : ""}`} />
          </span>
        </h3>

        {/* Verified contextual highlights for tests & architectural truth */}
        {project.slug === "virtual-office" && (
          <div className="text-[10px] leading-snug line-clamp-2 pt-0.5 opacity-90">
            <span className="font-semibold underline">Personal Module Contributions:</span>{" "}
            Healthcare & accounting SaaS workflows with database integration.
          </div>
        )}

        {project.slug === "spendwise" && (
          <div className="text-[10px] leading-snug line-clamp-2 pt-0.5 opacity-90">
            <span className="font-semibold underline">
              Full-Stack Personal Financial Management Platform
            </span>{" "}
            with per-user data isolation.
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1 pt-1.5 font-mono text-[9px]">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className={`px-1.5 py-0.5 rounded border border-white/10 ${
                theme.bg === "bg-[#FFFFFF]" ? "bg-black/5 text-ink" : "bg-white/10 text-white"
              }`}
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className={`px-1 py-0.5 opacity-60 ${theme.mutedText}`}>
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Link Footer */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
          <span className="font-medium group-hover:underline inline-flex items-center gap-1">
            <span>View Architecture</span>
            <ArrowUpRight className={`w-3 h-3 transition-transform duration-300 ${isHovered ? "translate-x-0.5 -translate-y-0.5" : ""}`} />
          </span>

          {project.slug === "polar-mission" && (
            <a
              href="https://polarmission.io"
              target="_blank"
              rel="noopener noreferrer"
              data-external="true"
              onClick={(e) => {
                if (isDragging) e.preventDefault();
              }}
              className="inline-flex items-center gap-1 text-[10px] underline opacity-90 hover:opacity-100 relative z-30"
            >
              <span>Visit polarmission.io</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
