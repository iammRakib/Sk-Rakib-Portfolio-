"use client";

import React, { useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface HoverRevealCardProps {
  primaryContent: React.ReactNode;
  secondaryContent: React.ReactNode;
  align?: "left" | "right";
  width?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Connected Two-Slide Hover Card Component
 * On desktop hover or focus, Panel 1 moves smoothly upward while Panel 2
 * slides downward from beneath Panel 1 in the opposite direction.
 */
export function HoverRevealCard({
  primaryContent,
  secondaryContent,
  align = "left",
  width = "w-72 sm:w-80",
  accentColor = "#CEFF1A",
  className,
}: HoverRevealCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFocus = () => setIsOpen(true);
  const handleBlur = (e: React.FocusEvent) => {
    if (
      containerRef.current &&
      !containerRef.current.contains(e.relatedTarget as Node)
    ) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn("relative group/reveal-card inline-block", className)}
    >
      {/* =================================================================== */}
      {/* PANEL 1: Primary Trigger Surface                                   */}
      {/* Moves slightly upward on hover over 550ms with refined cubic bezier */}
      {/* =================================================================== */}
      <div
        className="relative z-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: isOpen ? "translateY(-3px)" : "translateY(0px)",
        }}
      >
        {primaryContent}
      </div>

      {/* =================================================================== */}
      {/* PANEL 2: Connected Secondary Sliding Card                          */}
      {/* Slides downward in the opposite direction with brand accent strip  */}
      {/* Hidden on touch/mobile to prevent viewport overflow                 */}
      {/* =================================================================== */}
      <div
        aria-hidden={!isOpen}
        className={cn(
          "hidden md:block absolute z-30 pt-2 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]",
          width,
          align === "left" ? "left-0" : "right-0"
        )}
        style={{
          top: "100%",
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? "translateY(6px)" : "translateY(-10px)",
          pointerEvents: isOpen ? "auto" : "none",
          visibility: isOpen ? "visible" : "hidden",
        }}
      >
        {/* Invisible Hover Bridge ensuring continuous pointer tracking */}
        <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

        {/* Card Body */}
        <div className="bg-[#FAF8F5] border border-hairline-strong rounded-2xl shadow-[0_16px_36px_-8px_rgba(0,0,0,0.18),0_4px_12px_rgba(0,0,0,0.08)] overflow-hidden text-ink">
          {/* Top Brand-Colored Accent Line */}
          <div
            className="h-1 w-full"
            style={{ backgroundColor: accentColor }}
          />

          {/* Secondary Panel Content */}
          <div className="p-4 sm:p-5">{secondaryContent}</div>
        </div>
      </div>
    </div>
  );
}

