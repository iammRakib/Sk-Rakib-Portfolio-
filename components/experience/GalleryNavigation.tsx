"use client";

import { Project } from "@/lib/types";

interface GalleryNavigationProps {
  projects: Project[];
  activeIndex: number;
}

export function GalleryNavigation({
  projects,
  activeIndex,
}: GalleryNavigationProps) {
  const currentProject = projects[activeIndex] || projects[0];

  return (
    <div className="relative w-full max-w-4xl mx-auto pt-8 sm:pt-12 flex flex-col items-center space-y-4 select-none font-mono text-xs">
      {/* 1. Compass / Dial Pointer matching Reference B */}
      <div className="relative flex flex-col items-center space-y-1.5">
        <div className="flex items-center gap-2 text-ink">
          <span className="text-[#E63914] text-xs font-black">▲</span>
          <span className="font-bold uppercase tracking-widest text-xs sm:text-sm">
            {currentProject.title}
          </span>
          <span className="text-ink-faint text-[10px]">/</span>
          <span className="text-ink-muted text-[11px] uppercase tracking-wider">
            {currentProject.category}
          </span>
        </div>

        {/* Curved Track Text Annotation matching Reference B */}
        <div className="relative w-72 sm:w-96 h-7 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-14 border-t-2 border-dashed border-ink/20 rounded-t-full pointer-events-none" />
          <span className="text-[10px] tracking-[0.25em] text-ink-muted uppercase font-mono">
            PORTFOLIO // SPATIAL ARCHITECTURE
          </span>
        </div>
      </div>

      {/* 2. HUD Status Telemetry & Gesture Instruction (Zero navigation buttons or dots) */}
      <div className="flex items-center gap-3 text-ink-muted text-[11px]">
        <span className="font-semibold text-ink">
          DECK: 0{activeIndex + 1} / 0{projects.length}
        </span>
        <span className="text-ink-faint">·</span>
        <span className="flex items-center gap-1.5 text-[#E63914] font-medium tracking-wide">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E63914] animate-pulse" />
          <span className="uppercase">SWIPE OR DRAG TO ROTATE</span>
        </span>
        <span className="text-ink-faint hidden sm:inline">·</span>
        <span className="hidden sm:inline text-ink-faint text-[10px]">
          [← / → KEYS]
        </span>
      </div>
    </div>
  );
}
