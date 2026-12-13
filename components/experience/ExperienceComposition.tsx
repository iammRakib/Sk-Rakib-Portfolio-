"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Trophy,
  X,
  CheckCircle2,
  Building2,
  MapPin,
  Calendar,
  Award,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { experiences } from "@/data/experience";
import { Experience } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * 3-tier stepped stair glyph matching the reference image tab icon.
 */
function SteppedTierGlyph({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M1 14h14V2h-4.5v4H6.5v4H1v4z" />
    </svg>
  );
}

/**
 * 4 square hollow corner reticle brackets matching CAD / technical editorial frame.
 */
function CornerReticles({ borderColor = "border-ink" }: { borderColor?: string }) {
  return (
    <>
      <span
        className={cn(
          "absolute -top-1.5 -left-1.5 w-3 h-3 border pointer-events-none z-10",
          borderColor
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "absolute -top-1.5 -right-1.5 w-3 h-3 border pointer-events-none z-10",
          borderColor
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "absolute -bottom-1.5 -left-1.5 w-3 h-3 border pointer-events-none z-10",
          borderColor
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "absolute -bottom-1.5 -right-1.5 w-3 h-3 border pointer-events-none z-10",
          borderColor
        )}
        aria-hidden="true"
      />
    </>
  );
}

/**
 * Nudge-style chamfered category tag badge with 45° angled top-left corner.
 */
function ChamferedTag({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 font-mono text-[10.5px] sm:text-xs font-bold tracking-wider uppercase select-none transition-all duration-200 hover:-translate-y-0.5 hover:scale-105",
        className
      )}
      style={{
        clipPath: "polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)",
      }}
    >
      {label}
    </span>
  );
}

export function ExperienceComposition() {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Track viewport size for pinning activation (desktop/laptop/tablet-landscape vs mobile)
  useEffect(() => {
    function checkViewport() {
      setIsDesktop(window.innerWidth >= 1024);
    }
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Find Kyptronix and Zoblik from verified data
  const kyptronixExp =
    experiences.find((e) => e.company.includes("Kyptronix")) || experiences[0];
  const zoblikExp =
    experiences.find((e) => e.company.includes("Zoblik")) || experiences[1];

  // Pinned scroll progress for the 300vh showcase container on desktop
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80px", "end end"],
  });

  // =========================================================================
  // SCROLL-DRIVEN SEQUENTIAL CARD STACK (PHASED INTERVALS)
  //
  // Phase 1 (0.00 - 0.28): Experience 01 Presentation
  //   - Card 1 pinned and 100% active (opacity: 1, scale: 1, y: 0)
  //   - Card 2 parked below viewport (y: 105%)
  //
  // Phase 2 (0.28 - 0.68): Controlled Overlap Transition
  //   - Card 2 rises smoothly from 105% to 0% and scales from 0.98 to 1.0
  //   - Card 1 recedes: scales from 1.0 to 0.94, opacity from 1.0 to 0.30, y from 0 to -24px
  //
  // Phase 3 (0.68 - 0.92): Experience 02 Presentation
  //   - Card 2 pinned and 100% active (opacity: 1, scale: 1, y: 0)
  //   - Card 1 settled in background
  //
  // Phase 4 (0.92 - 1.00): Natural Release into subsequent content / footer
  // =========================================================================

  // Card 1 transforms
  const card1Scale = useTransform(scrollYProgress, [0.28, 0.68], [1, 0.94], { clamp: true });
  const card1Opacity = useTransform(scrollYProgress, [0.28, 0.68], [1, 0.30], { clamp: true });
  const card1Y = useTransform(scrollYProgress, [0.28, 0.68], [0, -24], { clamp: true });
  const card1PointerEvents = useTransform(scrollYProgress, (v) => (v > 0.55 ? "none" : "auto"));

  // Card 2 transforms
  const card2Y = useTransform(scrollYProgress, [0.28, 0.68], ["105%", "0%"], { clamp: true });
  const card2Scale = useTransform(scrollYProgress, [0.28, 0.68], [0.98, 1], { clamp: true });
  const card2PointerEvents = useTransform(scrollYProgress, (v) => (v < 0.4 ? "none" : "auto"));

  // Handle Escape key to close modal
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && selectedExp) {
        setSelectedExp(null);
      }
    }

    if (selectedExp) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedExp]);

  // If user requests reduced motion OR on mobile/tablet portrait (< 1024px),
  // render the accessible, readable vertical document stack without pinning.
  const isPinnedMode = isDesktop && !shouldReduceMotion;

  return (
    <>
      {!isPinnedMode ? (
        /* ================================================================= */
        /* MOBILE & ACCESSIBLE FALLBACK: SEQUENTIAL VERTICAL FLOW           */
        /* ================================================================= */
        <div className="w-full max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ZoblikCard
              exp={zoblikExp}
              onSelect={() => setSelectedExp(zoblikExp)}
              isStatic
            />
          </motion.div>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <KyptronixCard
              exp={kyptronixExp}
              onSelect={() => setSelectedExp(kyptronixExp)}
              isStatic
            />
          </motion.div>
        </div>
      ) : (
        /* ================================================================= */
        /* DESKTOP & LAPTOP: PINNED SEQUENTIAL CARD STACK (300vh TRACK)     */
        /* ================================================================= */
        <div
          ref={containerRef}
          className="relative w-full"
          style={{ height: "300vh" }}
        >
          <div className="sticky top-16 md:top-20 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
            {/* Dynamically fitted card container to avoid viewport clipping on all screen heights */}
            <div className="relative w-full max-w-6xl mx-auto h-[min(580px,calc(100vh-7rem))]">
              {/* ----------------------------------------------------------- */}
              {/* CARD 1: ZOBLIK INTERNATIONAL (CYAN #14D4ED)                 */}
              {/* ----------------------------------------------------------- */}
              <motion.div
                style={{
                  scale: card1Scale,
                  opacity: card1Opacity,
                  y: card1Y,
                  pointerEvents: card1PointerEvents,
                  zIndex: 10,
                }}
                className="absolute inset-0 w-full h-full flex flex-col will-change-transform"
              >
                <ZoblikCard
                  exp={zoblikExp}
                  onSelect={() => setSelectedExp(zoblikExp)}
                />
              </motion.div>

              {/* ----------------------------------------------------------- */}
              {/* CARD 2: KYPTRONIX LLP (NEAR-BLACK #101216)                  */}
              {/* ----------------------------------------------------------- */}
              <motion.div
                style={{
                  y: card2Y,
                  scale: card2Scale,
                  pointerEvents: card2PointerEvents,
                  zIndex: 20,
                }}
                className="absolute inset-0 w-full h-full flex flex-col will-change-transform drop-shadow-2xl"
              >
                <KyptronixCard
                  exp={kyptronixExp}
                  onSelect={() => setSelectedExp(kyptronixExp)}
                />
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Accessible Trajectory Modal */}
      <AnimatePresence>
        {selectedExp && (
          <ExperienceModal
            selectedExp={selectedExp}
            onClose={() => setSelectedExp(null)}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Card 1 Component: Zoblik International (Vivid Cyan #14D4ED)
 */
function ZoblikCard({
  exp,
  onSelect,
  isStatic = false,
}: {
  exp: Experience;
  onSelect: () => void;
  isStatic?: boolean;
}) {
  return (
    <section
      aria-label={`Experience 01: ${exp.company}`}
      className={cn("relative w-full h-full flex flex-col", isStatic && "h-auto")}
    >
      {/* Top-left Angled Tab: EXPERIENCE 01 */}
      <div className="flex items-end shrink-0 h-10 sm:h-11">
        <div className="h-full px-5 sm:px-7 bg-[#14D4ED] flex items-center gap-2 text-ink font-mono text-xs sm:text-sm font-bold tracking-widest uppercase">
          <SteppedTierGlyph className="w-3.5 h-3.5" />
          <span>EXPERIENCE 01</span>
        </div>
        <div
          className="w-10 sm:w-11 h-full bg-[#14D4ED]"
          style={{
            clipPath: "polygon(0 0, 0 100%, 100% 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Main Cyan Panel Body */}
      <div className="group/exp relative flex-1 min-h-0 bg-[#14D4ED] rounded-b-2xl sm:rounded-b-3xl p-5 sm:p-7 lg:p-8 xl:p-9 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full items-center">
          {/* Left Column: Role, Employer, Award, Description, Category Tags */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4 lg:space-y-0 py-1 min-h-0">
            <div className="space-y-2.5 sm:space-y-3.5">
              {/* Date Row */}
              <div className="flex items-center gap-2 text-ink font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase">
                <span
                  className="w-2 h-2 rounded-full bg-ink shrink-0"
                  aria-hidden="true"
                />
                <span>SEP 2025 – JAN 2026</span>
              </div>

              {/* Role Title */}
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] text-ink tracking-tight leading-tight">
                {exp.role}
              </h2>

              {/* Employer & Star Performer Award Row */}
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={onSelect}
                  aria-haspopup="dialog"
                  className="font-sans font-bold text-base sm:text-lg text-ink inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="hover-underline-rtl">{exp.company}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                {/* Star Performer Badge */}
                {exp.award && (
                  <div
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#CEFF1A] text-ink rounded-lg shadow-xs select-none transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5"
                    title={`${exp.award} — Awarded for exceptional feature delivery`}
                  >
                    <Trophy
                      className="w-3.5 h-3.5 fill-ink text-ink shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col text-[9.5px] font-black uppercase leading-[1.05] font-mono tracking-wider">
                      <span>STAR</span>
                      <span>PERFORMER</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Description Text */}
              <p className="font-sans text-xs sm:text-sm lg:text-[13.5px] xl:text-base text-ink/85 font-normal leading-relaxed max-w-md pt-0.5">
                {exp.summary}
              </p>

              {/* View Experience Action Link */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onSelect}
                  aria-haspopup="dialog"
                  className="group inline-flex items-center gap-1.5 font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-ink underline underline-offset-4 decoration-ink/60 hover:decoration-ink transition-colors cursor-pointer"
                >
                  <span className="hover-underline-rtl">VIEW EXPERIENCE</span>
                  <span
                    className="text-sm leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Category Tags (Nudge-style Chamfered Badges) */}
            <div className="flex flex-wrap gap-2 pt-3">
              {["JAVASCRIPT (ES6+)", "REST APIS", "CROSS-BROWSER QA"].map(
                (tag) => (
                  <ChamferedTag
                    key={tag}
                    label={tag}
                    className="bg-ink text-canvas-pure hover:bg-ink/90"
                  />
                )
              )}
            </div>
          </div>

          {/* Right Column: Tall Immersive Image Frame (~58% Width) */}
          <div className="lg:col-span-7 flex justify-center items-center h-full w-full min-h-0">
            <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[380px] xl:h-[440px] max-h-full border border-ink/80 bg-[#14D4ED] overflow-visible shadow-sm transition-shadow duration-300 group-hover/exp:shadow-lg">
              <CornerReticles borderColor="border-ink" />

              {/* Artwork Image */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/experience-zoblik.png"
                  alt="Zoblik International Experience — JavaScript interfaces, REST API integration, and production UI components"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover/exp:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Card 2 Component: Kyptronix LLP (Charcoal Black #101216)
 */
function KyptronixCard({
  exp,
  onSelect,
  isStatic = false,
}: {
  exp: Experience;
  onSelect: () => void;
  isStatic?: boolean;
}) {
  return (
    <section
      aria-label={`Experience 02: ${exp.company}`}
      className={cn("relative w-full h-full flex flex-col", isStatic && "h-auto")}
    >
      {/* Top Header Row with Interlocking Raised Tab: EXPERIENCE 02 */}
      <div className="flex items-end shrink-0 h-10 sm:h-11 relative">
        <div className="absolute bottom-0 left-4 sm:left-[18%] lg:left-[22%] z-20">
          <div className="relative">
            <svg
              viewBox="0 0 234 44"
              className="w-[180px] sm:w-[220px] lg:w-[234px] h-[36px] sm:h-[40px] lg:h-[44px] block overflow-visible"
              aria-hidden="true"
            >
              <polygon points="0,44 44,0 190,0 234,44" fill="#101216" />
              <line
                x1="0"
                y1="44"
                x2="44"
                y2="0"
                stroke="#CEFF1A"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center pl-7 sm:pl-10 lg:pl-12 gap-2 text-white font-mono text-[10.5px] sm:text-xs font-bold tracking-widest uppercase">
              <SteppedTierGlyph className="w-3.5 h-3.5" />
              <span>EXPERIENCE 02</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Black Panel Body */}
      <div className="group/exp relative flex-1 min-h-0 bg-[#101216] rounded-b-2xl sm:rounded-b-3xl p-5 sm:p-7 lg:p-8 xl:p-9 overflow-hidden shadow-2xl flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full items-center">
          {/* Left Column: Role, Employer, Description, Category Tags */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4 lg:space-y-0 py-1 min-h-0">
            <div className="space-y-2.5 sm:space-y-3.5">
              {/* Date Row */}
              <div className="flex items-center gap-2 text-white/90 font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase">
                <span
                  className="w-2 h-2 rounded-full bg-white shrink-0"
                  aria-hidden="true"
                />
                <span>AUG 2026 – PRESENT</span>
              </div>

              {/* Role Title */}
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] text-white tracking-tight leading-tight">
                {exp.role}
              </h2>

              {/* Employer Row */}
              <div className="flex items-center gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={onSelect}
                  aria-haspopup="dialog"
                  className="font-sans font-bold text-base sm:text-lg text-white inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="hover-underline-rtl">{exp.company}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Description Text */}
              <p className="font-sans text-xs sm:text-sm lg:text-[13.5px] xl:text-base text-white/80 font-normal leading-relaxed max-w-md pt-0.5">
                {exp.summary}
              </p>

              {/* View Experience Action Link */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onSelect}
                  aria-haspopup="dialog"
                  className="group inline-flex items-center gap-1.5 font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors cursor-pointer"
                >
                  <span className="hover-underline-rtl">VIEW EXPERIENCE</span>
                  <span
                    className="text-sm leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Category Tags (Nudge-style Chamfered Badges) */}
            <div className="flex flex-wrap gap-2 pt-3">
              {["FULL STACK", "ENTERPRISE SAAS", "REST APIS"].map((tag) => (
                <ChamferedTag
                  key={tag}
                  label={tag}
                  className="bg-[#1D2026] text-canvas-pure border border-white/20 hover:border-[#CEFF1A]/80"
                />
              ))}
            </div>
          </div>

          {/* Right Column: Tall Immersive Image Frame (~58% Width) */}
          <div className="lg:col-span-7 flex justify-center items-center h-full w-full min-h-0">
            <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[380px] xl:h-[440px] max-h-full border border-white/80 bg-[#101216] overflow-visible shadow-sm transition-shadow duration-300 group-hover/exp:shadow-2xl">
              <CornerReticles borderColor="border-white" />

              {/* Artwork Image */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/experience-kyptronix.png"
                  alt="Kyptronix LLP Experience — Full-stack SaaS development, Node.js REST APIs, responsive UIs and analytics dashboards"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover/exp:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Accessible Experience Detail Modal Component
 */
function ExperienceModal({
  selectedExp,
  onClose,
  shouldReduceMotion,
}: {
  selectedExp: Experience;
  onClose: () => void;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-canvas border border-hairline-strong rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-hairline pb-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted font-bold block mb-1">
              Verified Trajectory
            </span>
            <h3
              id="modal-title"
              className="font-sans font-extrabold text-2xl text-ink tracking-tight"
            >
              {selectedExp.role}
            </h3>
            <p className="font-sans font-bold text-base text-ink mt-0.5">
              {selectedExp.company}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="p-2 text-ink-muted hover:text-ink rounded-lg hover:bg-surface transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Meta Tags */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-ink-muted">
          <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface">
            <Calendar className="w-3.5 h-3.5 shrink-0 text-ink" />
            <span>{selectedExp.period}</span>
          </div>
          <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-ink" />
            <span>{selectedExp.location}</span>
          </div>
          <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-ink" />
            <span>{selectedExp.workMode}</span>
          </div>
        </div>

        {/* Award Citation if present */}
        {selectedExp.award && (
          <div className="p-4 rounded-xl bg-[#CEFF1A]/20 border border-[#CEFF1A]/80 flex items-start gap-3">
            <Award className="w-5 h-5 text-ink shrink-0 mt-0.5" />
            <div>
              <h4 className="font-sans font-bold text-sm text-ink uppercase tracking-wide">
                {selectedExp.award}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-ink-muted mt-0.5 leading-relaxed">
                Honored by the CEO & Founder for exceptional feature delivery, frontend engineering quality, and cross-browser reliability.
              </p>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="space-y-2">
          <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold">
            Overview
          </h4>
          <p className="font-sans text-sm text-ink-muted leading-relaxed">
            {selectedExp.summary}
          </p>
        </div>

        {/* Responsibilities */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold">
            Key Deliverables & Responsibilities
          </h4>
          <ul className="space-y-2">
            {selectedExp.responsibilities.map((resp, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedExp.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-surface border border-hairline font-mono text-xs text-ink font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Close Button Footer */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-ink text-canvas rounded-full font-mono text-xs font-bold tracking-wider uppercase hover:bg-ink/85 transition-colors cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
