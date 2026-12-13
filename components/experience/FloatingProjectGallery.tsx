"use client";

import { useRef, useState, useEffect, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { projects as allProjects } from "@/data/projects";
import { FloatingProjectCard } from "./FloatingProjectCard";
import { Container } from "@/components/layout/Container";

// Select 5 showcase projects matching Reference Image 2:
// 1. Polar Mission (dark)
// 2. VirtualOffice (clean white & cobalt)
// 3. CareerOS v2 (obsidian & lime)
// 4. SpendWise (clean white & ink)
// 5. School Guard (navy & gold)
const FEATURED_SLUGS = [
  "polar-mission",
  "virtual-office",
  "careeros",
  "spendwise",
  "school-guard",
];

const featuredProjects = FEATURED_SLUGS.map((slug) =>
  allProjects.find((p) => p.slug === slug)
).filter(Boolean) as typeof allProjects;

// Fallback to allProjects if fewer than 5 matched
const projects = featuredProjects.length >= 3 ? featuredProjects : allProjects.slice(0, 5);

// Filter categories
const FILTER_TABS = [
  { id: "all", label: "All", hasDot: true },
  { id: "web", label: "Web Apps", hasDot: false },
  { id: "mobile", label: "Mobile Apps", hasDot: false },
  { id: "uiux", label: "UI/UX", hasDot: false },
  { id: "opensource", label: "Open Source", hasDot: false },
];

// Hand-drawn arrow label for each card index
const CARD_LABELS = [
  "POLAR MISSION",
  "VIRTUAL OFFICE",
  "CAREEROS V2",
  "SPENDWISE",
  "SCHOOL GUARD",
];

// SSR-safe Window & Reduced Motion subscriptions
const subscribeWindowResize = (callback: () => void) => {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
};
const getWindowWidth = () => (typeof window !== "undefined" ? window.innerWidth : 1200);
const getServerWidth = () => 1200;

const subscribeReducedMotion = (callback: () => void) => {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};
const getReducedMotion = () =>
  typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
const getServerReducedMotion = () => false;

// Compute initial static styles for zero flash on mount
function getInitialCardStyle(index: number, progress = 2.0) {
  const delta = index - progress;
  const absDelta = Math.abs(delta);
  const stepX = 220;
  const stepY = 16;
  const depthZ = 55;

  const x = delta * stepX;
  const y = absDelta * stepY - (1 - Math.min(1, absDelta)) * 16;
  const z = 60 - absDelta * depthZ;
  const rotateY = -Math.max(-2.5, Math.min(2.5, delta)) * 10;
  const rotateZ = delta * 6.5 - (1 - Math.min(1, absDelta)) * 1.5;
  const scale = Math.max(0.75, 1.02 - absDelta * 0.07);

  let opacity = 1.0;
  if (absDelta > 2.2) {
    opacity = Math.max(0, 1 - (absDelta - 2.2) * 1.25);
  }
  const zIndex = Math.round(50 - absDelta * 8);

  return {
    transform: `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(0deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    zIndex: String(zIndex),
    opacity: opacity.toFixed(3),
  };
}

export function FloatingProjectGallery() {
  const [activeIndex, setActiveIndex] = useState(2); // Center card (CareerOS v2) default
  const [activeFilter, setActiveFilter] = useState("all");
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const viewportWidth = useSyncExternalStore(subscribeWindowResize, getWindowWidth, getServerWidth);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  // DOM node references for direct 60/120fps hardware-accelerated transforms
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Unified Spatial Physics Engine state
  const progressRef = useRef(2.0); // Center card index (2) default
  const targetProgressRef = useRef(2.0);
  const velocityRef = useRef(0.0);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startProgressRef = useRef(2.0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const pointerVelocityXRef = useRef(0);
  const hasDecidedDirectionRef = useRef(false);
  const isVerticalScrollRef = useRef(false);

  // Sequential Ping-Pong Autoplay State
  // Sequence: 0 -> 1 -> 2 -> 3 -> 4 -> 3 -> 2 -> 1 -> 0 -> 1...
  const autoplayDirectionRef = useRef<1 | -1>(1); // 1 = forward, -1 = backward
  const lastInteractionTimeRef = useRef(0);
  const isVisibleRef = useRef(true);
  const isTabActiveRef = useRef(true);
  const timeRef = useRef(0);
  const lastRafTimeRef = useRef(0);

  // Hover interpolation state
  const hoveredIndexRef = useRef<number | null>(null);
  const hoverWeightRef = useRef(0.0);

  // Spring to target index with optional initial velocity
  const springTo = useCallback((target: number, initialVelocity = 0) => {
    targetProgressRef.current = target;
    velocityRef.current = initialVelocity;
  }, []);

  // Hover handlers
  const handleHoverEnter = useCallback((index: number) => {
    if (isDraggingRef.current) return;
    hoveredIndexRef.current = index;
    setHoveredCard(index);
    lastInteractionTimeRef.current = performance.now(); // Pauses autoplay while inspecting
  }, []);

  const handleHoverLeave = useCallback(() => {
    hoveredIndexRef.current = null;
    setHoveredCard(null);
    lastInteractionTimeRef.current = performance.now();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      const total = projects.length;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        lastInteractionTimeRef.current = performance.now();
        const next = Math.max(0, Math.round(targetProgressRef.current) - 1);
        autoplayDirectionRef.current = -1;
        springTo(next);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        lastInteractionTimeRef.current = performance.now();
        const next = Math.min(total - 1, Math.round(targetProgressRef.current) + 1);
        autoplayDirectionRef.current = 1;
        springTo(next);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [springTo]);

  // Viewport IntersectionObserver & Visibility handling to save battery when offscreen
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries[0]?.isIntersecting ?? true;
        isVisibleRef.current = isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabActiveRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Coordinated Unified RAF Animation Loop
  useEffect(() => {
    let animationId: number;

    const renderLoop = (now: number) => {
      animationId = requestAnimationFrame(renderLoop);

      // Save CPU/battery when tab is in background or gallery is scrolled offscreen
      if (!isTabActiveRef.current || !isVisibleRef.current) {
        lastRafTimeRef.current = now;
        return;
      }

      if (!lastRafTimeRef.current) lastRafTimeRef.current = now;
      const dt = Math.min(0.064, (now - lastRafTimeRef.current) / 1000);
      lastRafTimeRef.current = now;

      if (!lastInteractionTimeRef.current) lastInteractionTimeRef.current = now;

      // 1. Advance global time
      timeRef.current += dt;
      const time = timeRef.current;

      // 2. Smooth hover weight lerp
      const hasHover = hoveredIndexRef.current !== null && !isDraggingRef.current;
      const targetHoverWeight = hasHover ? 1.0 : 0.0;
      hoverWeightRef.current += (targetHoverWeight - hoverWeightRef.current) * Math.min(1.0, dt * 12);
      const hoverWeight = hoverWeightRef.current;
      const activeHoverIdx = hoveredIndexRef.current;

      // 3. Ping-Pong Autoplay Advancement Check (every 1.8 seconds)
      const totalProjects = projects.length;
      const isIdle = !isInteractingRef.current && !hasHover && !prefersReducedMotion;
      const idleTime = now - lastInteractionTimeRef.current;
      const AUTOPLAY_INTERVAL = 1800; // Exact 1.8s interval per prompt specification

      if (isIdle && idleTime > AUTOPLAY_INTERVAL && totalProjects > 1) {
        lastInteractionTimeRef.current = now;
        const currentRounded = Math.round(targetProgressRef.current);

        // Forward-then-backward ping-pong logic
        let nextIndex = currentRounded + autoplayDirectionRef.current;
        if (nextIndex >= totalProjects) {
          autoplayDirectionRef.current = -1;
          nextIndex = totalProjects - 2;
        } else if (nextIndex < 0) {
          autoplayDirectionRef.current = 1;
          nextIndex = 1;
        }

        const clampedNext = Math.max(0, Math.min(totalProjects - 1, nextIndex));
        springTo(clampedNext);
      }

      // 4. Spring physics calculation towards targetProgress
      if (!isDraggingRef.current) {
        if (prefersReducedMotion) {
          progressRef.current = targetProgressRef.current;
        } else {
          // Responsive spring parameters: stiffness k=150, damping c=20
          const k = 150;
          const c = 20;
          const displacement = progressRef.current - targetProgressRef.current;
          const springForce = -k * displacement;
          const dampingForce = -c * velocityRef.current;
          const acceleration = springForce + dampingForce;

          velocityRef.current += acceleration * dt;
          progressRef.current += velocityRef.current * dt;

          if (
            Math.abs(progressRef.current - targetProgressRef.current) < 0.001 &&
            Math.abs(velocityRef.current) < 0.005
          ) {
            progressRef.current = targetProgressRef.current;
            velocityRef.current = 0;
          }
        }
      }

      // 5. Ambient 3D floating respiration
      const isManual = isDraggingRef.current || Math.abs(velocityRef.current) > 0.05;
      const ambientFactor = prefersReducedMotion ? 0 : isManual ? 0.2 : 1.0;
      const ambientProgressDrift = Math.sin(time * 0.5) * 0.02 * ambientFactor;
      const effectiveProgress = progressRef.current + ambientProgressDrift;

      // Update active index state for HUD counter
      const newActiveIdx = Math.max(
        0,
        Math.min(totalProjects - 1, Math.round(progressRef.current))
      );
      setActiveIndex((prev) => (prev !== newActiveIdx ? newActiveIdx : prev));

      // 6. Compute and apply 3D transforms to all card DOM nodes
      const isMobile = viewportWidth < 640;
      const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

      const stepX = isMobile ? 140 : isTablet ? 190 : 230;
      const stepY = isMobile ? 10 : isTablet ? 14 : 18;
      const maxRotateZ = isMobile ? 5 : isTablet ? 7 : 8.5;
      const maxRotateY = isMobile ? 6 : isTablet ? 8 : 10;
      const depthZ = isMobile ? 35 : isTablet ? 45 : 55;

      for (let i = 0; i < totalProjects; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const delta = i - effectiveProgress;
        const absDelta = Math.abs(delta);

        let x = delta * stepX;
        let y = absDelta * stepY - (1 - Math.min(1, absDelta)) * (isMobile ? 10 : 16);
        let z = 60 - absDelta * depthZ;
        let rotateY = -Math.max(-2.5, Math.min(2.5, delta)) * maxRotateY;
        let rotateZ = delta * maxRotateZ - (1 - Math.min(1, absDelta)) * 1.5;
        const rotateX = 0;
        let scale = Math.max(0.75, (isMobile ? 1.01 : 1.03) - absDelta * 0.07);

        // Ambient 3D floating oscillation
        if (!prefersReducedMotion) {
          const floatY = Math.sin(time * 1.1 + i * 0.8) * 4.5 * ambientFactor;
          const floatZ = Math.cos(time * 0.9 + i * 0.7) * 6 * ambientFactor;
          const floatTilt = Math.sin(time * 0.7 + i * 1.0) * 0.6 * ambientFactor;
          y += floatY;
          z += floatZ;
          rotateZ += floatTilt;
        }

        // Hover interpolation
        if (hoverWeight > 0.001) {
          if (i === activeHoverIdx) {
            y -= 14 * hoverWeight;
            z += 30 * hoverWeight;
            scale *= 1 + 0.04 * hoverWeight;
            rotateY *= 1 - 0.7 * hoverWeight;
            rotateZ *= 1 - 0.7 * hoverWeight;
          } else if (activeHoverIdx !== null) {
            const pushDir = i < activeHoverIdx ? -1 : 1;
            x += pushDir * 20 * hoverWeight;
            z -= 8 * hoverWeight;
          }
        }

        // Calculate opacity and zIndex
        let opacity = 1.0;
        if (absDelta > 2.2) {
          opacity = Math.max(0, 1 - (absDelta - 2.2) * 1.25);
        }
        if (hoverWeight > 0.001 && activeHoverIdx !== null && i !== activeHoverIdx) {
          opacity *= 1 - 0.1 * hoverWeight;
        }

        let zIndex = Math.round(50 - absDelta * 8);
        if (i === activeHoverIdx) {
          zIndex = 65;
        }

        // Direct DOM update with hardware-accelerated transforms
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = absDelta > 2.2 ? "none" : "auto";
      }
    };

    animationId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animationId);
  }, [prefersReducedMotion, springTo, viewportWidth]);

  // Pointer / Touch Swipe Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    activePointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    startProgressRef.current = progressRef.current;
    pointerVelocityXRef.current = 0;
    hasDecidedDirectionRef.current = false;
    isVerticalScrollRef.current = false;

    // Immediately stop velocity so user has 100% control
    velocityRef.current = 0;
    lastInteractionTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;

    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    // 6px threshold to distinguish clicks from intentional drags
    if (!hasDecidedDirectionRef.current) {
      const dist = Math.hypot(dx, dy);
      if (dist < 6) return;

      hasDecidedDirectionRef.current = true;

      // Allow natural vertical scroll on mobile
      if (Math.abs(dy) > Math.abs(dx) && e.pointerType === "touch") {
        isVerticalScrollRef.current = true;
        activePointerIdRef.current = null;
        isInteractingRef.current = false;
        return;
      }

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Fallback
      }

      isDraggingRef.current = true;
      setIsDragging(true);
      hoveredIndexRef.current = null;
      setHoveredCard(null);
    }

    if (isVerticalScrollRef.current) return;

    const now = performance.now();
    const dt = now - lastPointerTimeRef.current;
    if (dt > 10) {
      pointerVelocityXRef.current = (e.clientX - lastPointerXRef.current) / dt;
      lastPointerXRef.current = e.clientX;
      lastPointerTimeRef.current = now;
    }

    const sensitivity = viewportWidth < 640 ? 240 : viewportWidth < 1024 ? 300 : 360;
    const deltaProgress = -dx / sensitivity;
    const rawProgress = startProgressRef.current + deltaProgress;

    // Elastic boundary resistance
    const minP = 0;
    const maxP = projects.length - 1;
    let clampedProgress = rawProgress;

    if (rawProgress < minP) {
      const overshoot = minP - rawProgress;
      clampedProgress = minP - (overshoot / (1 + overshoot * 1.5));
    } else if (rawProgress > maxP) {
      const overshoot = rawProgress - maxP;
      clampedProgress = maxP + (overshoot / (1 + overshoot * 1.5));
    }

    progressRef.current = clampedProgress;
    targetProgressRef.current = clampedProgress;
    lastInteractionTimeRef.current = performance.now();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Fallback
    }
    activePointerIdRef.current = null;
    isInteractingRef.current = false;
    lastInteractionTimeRef.current = performance.now();

    if (isDraggingRef.current) {
      setTimeout(() => {
        setIsDragging(false);
        isDraggingRef.current = false;
      }, 150);

      const currentP = progressRef.current;
      const vx = pointerVelocityXRef.current;

      let target: number;
      if (Math.abs(vx) > 0.3) {
        if (vx < -0.3) {
          target = Math.ceil(currentP);
          if (target === Math.floor(currentP)) target += 1;
          autoplayDirectionRef.current = 1;
        } else {
          target = Math.floor(currentP);
          if (target === Math.ceil(currentP)) target -= 1;
          autoplayDirectionRef.current = -1;
        }
      } else {
        target = Math.round(currentP);
      }

      const clampedTarget = Math.max(0, Math.min(projects.length - 1, target));
      springTo(clampedTarget, -vx * 0.05);
    } else {
      setIsDragging(false);
      isDraggingRef.current = false;
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    handlePointerUp(e);
  };

  return (
    <section
      id="featured-projects"
      className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-canvas border-b border-hairline overflow-hidden bg-paper"
    >
      {/* Decorative vertical category labels on far right margin (Desktop) */}
      <div className="hidden xl:flex absolute right-6 top-32 flex-col items-end gap-2 font-mono text-[9px] uppercase tracking-widest text-ink-muted select-none pointer-events-none opacity-80 z-20">
        <span className="text-cobalt text-xs font-bold">✦</span>
        <span>IDEAS</span>
        <span>CODE</span>
        <span>DESIGN</span>
        <span>DEPLOY</span>
      </div>

      <Container size="wide">
        {/* ======================================================== */}
        {/* 1. SECTION HEADING & CONTROLS (REFERENCE IMAGE 2)        */}
        {/* ======================================================== */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Section Marker: [ 02 ] —— MY WORK */}
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted font-semibold">
            <span>[ 02 ]</span>
            <span className="w-8 h-px bg-ink/30" />
            <span>MY WORK</span>
          </div>

          {/* Headline + Paragraph Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            
            {/* Left Headline: FEATURED PROJECTS with animated lime underline & doodle */}
            <div className="lg:col-span-7">
              <div className="relative inline-block">
                <h2 className="font-sans font-black tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[0.92] text-ink uppercase select-none">
                  <span>FEATURED</span>
                  <br />
                  <span className="font-serif italic font-normal text-cobalt tracking-normal lowercase capitalize pr-2 inline-block">
                    Projects
                  </span>
                  {/* Blue doodle sparkle lines */}
                  <span className="inline-block text-cobalt text-3xl sm:text-4xl -translate-y-2 select-none">
                    ✦
                  </span>
                </h2>

                {/* Hand-drawn Lime Curved Marker Underline Swoosh with Draw-In Reveal */}
                <svg
                  className="w-full h-4 sm:h-5 text-lime -mt-1 pointer-events-none drop-shadow-2xs"
                  viewBox="0 0 400 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                >
                  <motion.path
                    d="M 5,14 Q 150,2 395,12"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>
            </div>

            {/* Right Explanatory Paragraph */}
            <div className="lg:col-span-5 lg:pb-3">
              <p className="font-sans text-sm sm:text-base text-ink-muted leading-relaxed max-w-md">
                A collection of real-world projects where I turn ideas into functional, scalable and impactful products.
              </p>
            </div>

          </div>

          {/* Filter Pills Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-all shadow-2xs cursor-pointer ${
                    isSelected
                      ? "bg-ink text-canvas shadow-sm"
                      : "bg-canvas-pure border border-ink/25 text-ink hover:border-ink"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.hasDot && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? "bg-white" : "bg-ink"
                      }`}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ======================================================== */}
        {/* 2. SPATIAL 3D CARD SHOWCASE (REFERENCE IMAGE 2 DECK)     */}
        {/* ======================================================== */}
        <div className="relative mt-8 md:mt-12 py-8 sm:py-12 min-h-[560px] sm:min-h-[620px] md:min-h-[660px] flex flex-col items-center justify-center">
          
          {/* Decorative Floating 3D Crystal Cube (Upper-Right) */}
          <div className="hidden sm:block absolute top-0 right-12 w-16 sm:w-20 aspect-square pointer-events-none z-0 animate-float-slow opacity-85">
            <Image
              src="/images/hero-crystal.jpg"
              alt="Floating 3D Crystal"
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>

          {/* Blue Acrylic Paint Splash Accent (Bottom-Right) */}
          <div className="absolute -bottom-10 right-4 sm:right-16 w-36 h-24 bg-cobalt/85 rounded-full blur-xs -rotate-12 -z-10 opacity-75 pointer-events-none" />

          {/* Spatial 3D Deck Viewport */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onDragStart={(e) => e.preventDefault()}
            className="relative w-full h-[510px] sm:h-[540px] md:h-[570px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
            style={{
              perspective: "1200px",
              transformStyle: "preserve-3d",
            }}
          >
            {projects.map((project, idx) => {
              const isActive = activeIndex === idx;
              const isHovered = hoveredCard === idx;
              const label = CARD_LABELS[idx] || project.title.toUpperCase();

              return (
                <div
                  key={project.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      handleHoverEnter(idx);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") {
                      handleHoverLeave();
                    }
                  }}
                  className="absolute left-1/2 top-1/2 will-change-transform"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: getInitialCardStyle(idx, 2.0).transform,
                    zIndex: getInitialCardStyle(idx, 2.0).zIndex,
                    opacity: getInitialCardStyle(idx, 2.0).opacity,
                  }}
                >
                  {/* Hand-drawn Arrow Label pointing to this project */}
                  <div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none select-none text-center whitespace-nowrap z-40 transition-opacity duration-300"
                    style={{
                      opacity: isActive ? 1 : 0.65,
                    }}
                  >
                    <div className="font-mono text-[10px] font-bold tracking-widest text-ink uppercase flex items-center gap-1 justify-center">
                      <span>{label}</span>
                    </div>
                    {/* Sketch arrow SVG pointing downward */}
                    <svg className="w-5 h-5 mx-auto text-ink/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 4v14m0 0l-4-4m4 4l4-4" />
                    </svg>
                  </div>

                  {/* Project Card with Intentional Blank Preview Panel */}
                  <FloatingProjectCard
                    project={project}
                    isActive={isActive}
                    isHovered={isHovered}
                    isDragging={isDragging}
                  />
                </div>
              );
            })}
          </div>

          {/* ======================================================== */}
          {/* 3. BOTTOM CAROUSEL HUD & FOOTER LABELS                   */}
          {/* ======================================================== */}
          <div className="w-full mt-6 flex items-center justify-between font-mono text-xs text-ink-muted">
            
            {/* Left: REAL PROJECTS. —— REAL IMPACT. */}
            <div className="space-y-0.5">
              <div className="font-bold text-ink uppercase tracking-wider text-[11px] flex items-center gap-2">
                <span>REAL PROJECTS.</span>
                <span className="w-6 h-px bg-ink/40" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-ink-muted">
                REAL IMPACT.
              </div>
            </div>

            {/* Center: Buttonless Counter HUD: 01 / 05 */}
            <div className="flex items-center gap-3">
              <div
                data-testid="deck-counter"
                className="px-4 py-1.5 rounded-full border border-ink/30 bg-canvas-pure font-mono text-xs font-bold tracking-widest text-ink shadow-2xs"
              >
                <span>{`0${activeIndex + 1} / 0${projects.length}`}</span>
              </div>
            </div>

            {/* Right: SAME CURIOSITY BIGGER BUILDS. */}
            <div className="text-right space-y-0.5 font-mono text-[9px] uppercase tracking-widest text-ink-muted leading-tight">
              <div>SAME</div>
              <div>CURIOSITY</div>
              <div className="font-bold text-ink">BIGGER</div>
              <div className="font-bold text-ink">BUILDS.</div>
            </div>

          </div>

          {/* Bottom Complete Work Archive Link */}
          <div className="mt-8 pt-6 border-t border-hairline w-full flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            <span className="text-ink-muted">
              Displaying {projects.length} featured engineering systems
            </span>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-canvas hover:bg-ink/90 rounded-md font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-sm hover:shadow-md"
              >
                <span className="hover-underline-rtl">Explore Complete Work Archive</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
}
