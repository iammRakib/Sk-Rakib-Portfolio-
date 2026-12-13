"use client";

import React, { ReactNode, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FolderProjectCardProps {
  index?: number;
  number: string;
  title: string;
  subtitle: string;
  primaryTab: string;
  secondaryTab: string;
  chips: string[];
  align: "left" | "right";
  variant: "cyan-blue" | "deep-blue";
  annotation: {
    number: string;
    text: string[];
  };
  floatingBadge: ReactNode;
  previewImageSrc?: string;
  previewImageAlt?: string;
  previewComponent?: ReactNode;
  linkHref?: string;
  className?: string;
}

// De-synchronized floating parameters per card index (4-6s cycle, 6-12px vertical amplitude, 0.3-0.6 deg rotation)
const FLOAT_PROFILES = [
  { duration: 5.4, delay: 0.0, y: [-4, 6, -4], rotate: [-0.35, 0.35, -0.35] },
  { duration: 4.8, delay: 0.8, y: [5, -5, 5], rotate: [0.4, -0.3, 0.4] },
  { duration: 5.8, delay: 1.5, y: [-5, 5, -5], rotate: [-0.3, 0.35, -0.3] },
  { duration: 4.6, delay: 0.4, y: [4, -6, 4], rotate: [0.35, -0.35, 0.35] },
];

// Independent floating parameters for the dark metadata sticker badges (3-6px vertical motion, 3.8-4.6s cycle)
const BADGE_FLOAT_PROFILES = [
  { duration: 4.2, delay: 0.3, y: [-3, 3, -3] },
  { duration: 3.8, delay: 0.9, y: [3, -3, 3] },
  { duration: 4.5, delay: 1.2, y: [-3, 3, -3] },
  { duration: 4.0, delay: 0.5, y: [2, -4, 2] },
];

export function FolderProjectCard({
  index = 0,
  number,
  title,
  subtitle,
  primaryTab,
  secondaryTab,
  chips,
  align,
  variant,
  annotation,
  floatingBadge,
  previewImageSrc,
  previewImageAlt,
  previewComponent,
  linkHref = "/work",
  className,
}: FolderProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isDeepBlue = variant === "deep-blue";
  const isLeft = align === "left";

  const floatParams = FLOAT_PROFILES[index % FLOAT_PROFILES.length];
  const badgeFloatParams = BADGE_FLOAT_PROFILES[index % BADGE_FLOAT_PROFILES.length];

  // Scroll progress for gentle boundary fade-in and fade-out
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Gradual, progressive scroll-linked fade:
  // - [0 to 0.16]: entering bottom of viewport -> fade in from 0.25 to 1.0, scale 0.975 to 1.0
  // - [0.16 to 0.84]: fully visible comfortable reading zone -> opacity 1.0, scale 1.0
  // - [0.84 to 1.0]: approaching top boundary -> subtle fade out to 0.4, scale to 0.98
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.25, 1, 1, 0.4]
  );

  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.975, 1, 1, 0.98]
  );

  return (
    <article
      ref={containerRef}
      className={cn(
        "relative w-full flex flex-col md:flex-row items-center gap-6 lg:gap-8 my-6 sm:my-8 group/card",
        className
      )}
      aria-label={`${number} — ${title}`}
    >
      {/* =================================================================== */}
      {/* LEFT-SIDE ANNOTATION (For Right-aligned cards on Desktop)           */}
      {/* =================================================================== */}
      {!isLeft && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ opacity: shouldReduceMotion ? 1 : scrollOpacity }}
          className="hidden md:flex md:w-[38%] lg:w-[40%] items-center justify-end gap-3 pr-2 select-none"
        >
          {/* Annotation Label and Circular Badge */}
          <div className="flex flex-col items-end text-right group/annot transition-transform duration-300">
            <div className="w-8 h-8 rounded-full bg-[#D8EEFF] text-[#0A4B8E] flex items-center justify-center font-mono font-bold text-xs shadow-xs mb-1.5 border border-[#BCE0FD] transition-transform duration-300 group-hover/card:scale-105">
              {annotation.number}
            </div>
            <div className="font-sans font-black text-xs lg:text-[13px] tracking-wider text-ink uppercase leading-tight">
              {annotation.text.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>

          {/* Curved Connector Line pointing to Right Card */}
          <div className="flex-1 max-w-[140px] flex items-center pl-2" aria-hidden="true">
            <svg
              className="w-full h-8 overflow-visible"
              viewBox="0 0 140 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 0 16 C 40 16, 55 22, 75 22 C 95 22, 110 16, 140 16"
                stroke="#CBD5E1"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </motion.div>
      )}

      {/* =================================================================== */}
      {/* MAIN FOLDER CARD COMPONENT (~60% Width on Desktop)                 */}
      {/* =================================================================== */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : scrollOpacity,
          scale: shouldReduceMotion ? 1 : scrollScale,
        }}
        className="relative w-full md:w-[62%] lg:w-[60%] flex flex-col"
      >
        {/* Stable Interactive Click Target covering card (ensures 100% stability for clicks & screen readers) */}
        <Link
          href={linkHref}
          className="absolute inset-0 z-30 rounded-2xl sm:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          aria-label={title}
        >
          <span className="sr-only">{title}</span>
        </Link>

        {/* Mobile-Only Annotation Pill (Top bar) */}
        <div className="flex md:hidden items-center gap-2 mb-2 select-none">
          <span className="w-6 h-6 rounded-full bg-[#D8EEFF] text-[#0A4B8E] flex items-center justify-center font-mono font-bold text-[11px] border border-[#BCE0FD]">
            {annotation.number}
          </span>
          <span className="font-sans font-bold text-[11px] tracking-wider text-ink uppercase">
            {annotation.text.join(" ")}
          </span>
        </div>

        {/* Floating Animation Layer: moves subtly up and down with gentle rotation */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: floatParams.y,
                  rotate: floatParams.rotate,
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: floatParams.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: floatParams.delay,
                }
          }
          style={{ willChange: "transform" }}
          className="w-full flex flex-col pointer-events-none"
        >
          {/* Folder Top Tabs Bar */}
          <div
            className={cn(
              "flex items-end shrink-0 transition-transform duration-300",
              isLeft ? "pl-4 sm:pl-7" : "pl-16 sm:pl-28"
            )}
          >
            {/* Primary Tab (Dark Blue) */}
            <div
              className={cn(
                "h-9 sm:h-10 px-5 sm:px-7 rounded-t-2xl font-sans font-bold text-xs sm:text-sm text-white flex items-center justify-center shadow-xs select-none -mb-[1px] relative z-10 transition-colors duration-200",
                isDeepBlue ? "bg-[#093368]" : "bg-[#0A4B8E]"
              )}
            >
              {primaryTab}
            </div>

            {/* Secondary Tab (Light Sky Blue) */}
            <div
              className={cn(
                "h-9 sm:h-10 px-4 sm:px-6 rounded-t-2xl font-sans font-bold text-xs sm:text-sm flex items-center justify-center shadow-xs select-none ml-1 -mb-[1px] relative z-0 transition-colors duration-200",
                isDeepBlue ? "bg-[#64B0FF] text-[#093368]" : "bg-[#8ECAFC] text-[#0A4B8E]"
              )}
            >
              {secondaryTab}
            </div>
          </div>

          {/* Main Blue Folder Body */}
          <div
            className={cn(
              "relative p-5 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl shadow-xl overflow-visible text-white transition-all duration-400 ease-out group-hover/card:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] group-hover/card:-translate-y-1",
              isDeepBlue
                ? "bg-gradient-to-br from-[#1C68C4] via-[#1655A8] to-[#0E4288]"
                : "bg-gradient-to-br from-[#1E8FE1] via-[#167BC8] to-[#0A67B2]"
            )}
          >
            {/* Grid Layout inside Folder Card: Preview & Content */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
              {/* ------------------------------------------------------------- */}
              {/* PREVIEW FRAME (Left for Card 1/3, Right for Card 2/4)        */}
              {/* ------------------------------------------------------------- */}
              <div
                className={cn(
                  "sm:col-span-6 w-full",
                  isLeft ? "order-1" : "order-2 sm:order-2"
                )}
              >
                {/* Browser Window Frame with reveal animation and hover zoom */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full bg-[#12141A] rounded-xl overflow-hidden shadow-2xl border border-white/15 group/preview"
                >
                  {/* macOS Window Top Bar */}
                  <div className="h-6 px-3 bg-black/40 flex items-center gap-1.5 border-b border-white/10">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                  </div>

                  {/* Browser Content Area */}
                  <div className="relative w-full aspect-[16/10] bg-[#12141A] overflow-hidden">
                    {previewImageSrc ? (
                      <Image
                        src={previewImageSrc}
                        alt={previewImageAlt || title}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
                      />
                    ) : previewComponent ? (
                      previewComponent
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-white/40">
                        {title} Preview
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* ------------------------------------------------------------- */}
              {/* CONTENT BLOCK (Right for Card 1/3, Left for Card 2/4)        */}
              {/* ------------------------------------------------------------- */}
              <div
                className={cn(
                  "sm:col-span-6 flex flex-col justify-between space-y-4",
                  isLeft ? "order-2" : "order-1 sm:order-1"
                )}
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Number & Header Action Row */}
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-white/90">
                      {number} {"//"}
                    </span>

                    {/* Circular Arrow Button (Top Right for Left-cards) */}
                    {isLeft && (
                      <div
                        className="w-8 h-8 rounded-full bg-white text-ink flex items-center justify-center shadow-md transition-all duration-300 group-hover/card:scale-105 group-hover/card:bg-white/95"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                      </div>
                    )}
                  </div>

                  {/* Project Title */}
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-[32px] tracking-tight text-white leading-tight">
                    <span className="hover-underline-rtl cursor-pointer">
                      {title}
                    </span>
                  </h2>

                  {/* Subtitle / Tagline */}
                  <p className="font-sans text-xs sm:text-sm font-medium text-white/90 leading-snug mt-1.5 max-w-sm">
                    {subtitle}
                  </p>
                </motion.div>

                {/* Tags & Action Row */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="bg-white text-ink font-sans font-bold text-[11px] sm:text-xs px-3 py-1 rounded-full shadow-xs select-none transition-transform duration-200 group-hover/card:scale-105"
                      >
                        {chip}
                      </span>
                    ))}

                    {/* Circular Arrow Button (Bottom Left for Right-cards) */}
                    {!isLeft && (
                      <div
                        className="w-8 h-8 rounded-full bg-white text-ink flex items-center justify-center shadow-md ml-1 transition-all duration-300 group-hover/card:scale-105 group-hover/card:bg-white/95"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Dark Metadata Badge Overlapping Corner with independent float */}
            {floatingBadge && (
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: badgeFloatParams.y,
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: badgeFloatParams.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: badgeFloatParams.delay,
                      }
                }
                className={cn(
                  "absolute z-20 pointer-events-auto transition-transform duration-300 hover:scale-[1.02] hover:brightness-110",
                  isLeft
                    ? "-bottom-5 left-3 sm:left-4"
                    : "-bottom-6 right-3 sm:right-4"
                )}
              >
                {floatingBadge}
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* =================================================================== */}
      {/* RIGHT-SIDE ANNOTATION (For Left-aligned cards on Desktop)          */}
      {/* =================================================================== */}
      {isLeft && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ opacity: shouldReduceMotion ? 1 : scrollOpacity }}
          className="hidden md:flex md:w-[38%] lg:w-[40%] items-center justify-start gap-3 pl-2 select-none"
        >
          {/* Curved Connector Line coming from Left Card */}
          <div className="flex-1 max-w-[140px] flex items-center pr-2" aria-hidden="true">
            <svg
              className="w-full h-8 overflow-visible"
              viewBox="0 0 140 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 0 16 C 40 16, 55 22, 75 22 C 95 22, 110 16, 140 16"
                stroke="#CBD5E1"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Circular Badge and Annotation Label */}
          <div className="flex flex-col items-start text-left group/annot transition-transform duration-300">
            <div className="w-8 h-8 rounded-full bg-[#D8EEFF] text-[#0A4B8E] flex items-center justify-center font-mono font-bold text-xs shadow-xs mb-1.5 border border-[#BCE0FD] transition-transform duration-300 group-hover/card:scale-105">
              {annotation.number}
            </div>
            <div className="font-sans font-black text-xs lg:text-[13px] tracking-wider text-ink uppercase leading-tight">
              {annotation.text.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </article>
  );
}
