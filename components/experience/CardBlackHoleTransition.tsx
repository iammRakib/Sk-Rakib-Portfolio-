"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import dynamic from "next/dynamic";
import { ArrowRight, Orbit } from "lucide-react";

// Dynamically import Three.js scene with ssr: false for optimal initial bundle
const BlackHoleScene = dynamic(
  () => import("./BlackHoleScene").then((mod) => mod.BlackHoleScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-black flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border border-orange-500/20 border-t-orange-500 animate-spin" />
      </div>
    ),
  }
);

export function CardBlackHoleTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Native scroll progress through the 300vh pinned sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // Infall transforms for 4 cards across scrollProgress [0.0 -> 0.75]
  // Card 1: Top-Left -> Event Horizon (0,0)
  const card1X = useTransform(scrollYProgress, [0.05, 0.65], ["-32vw", "0vw"]);
  const card1Y = useTransform(scrollYProgress, [0.05, 0.65], ["-22vh", "0vh"]);
  const card1Scale = useTransform(scrollYProgress, [0.05, 0.65], [1.0, 0.12]);
  const card1Rotate = useTransform(scrollYProgress, [0.05, 0.65], [-12, 180]);
  const card1Opacity = useTransform(scrollYProgress, [0.0, 0.5, 0.65], [1, 0.9, 0]);

  // Card 2: Top-Right -> Event Horizon (0,0)
  const card2X = useTransform(scrollYProgress, [0.08, 0.68], ["32vw", "0vw"]);
  const card2Y = useTransform(scrollYProgress, [0.08, 0.68], ["-18vh", "0vh"]);
  const card2Scale = useTransform(scrollYProgress, [0.08, 0.68], [0.95, 0.12]);
  const card2Rotate = useTransform(scrollYProgress, [0.08, 0.68], [15, -160]);
  const card2Opacity = useTransform(scrollYProgress, [0.0, 0.52, 0.68], [1, 0.9, 0]);

  // Card 3: Bottom-Left -> Event Horizon (0,0)
  const card3X = useTransform(scrollYProgress, [0.12, 0.72], ["-28vw", "0vw"]);
  const card3Y = useTransform(scrollYProgress, [0.12, 0.72], ["24vh", "0vh"]);
  const card3Scale = useTransform(scrollYProgress, [0.12, 0.72], [1.05, 0.12]);
  const card3Rotate = useTransform(scrollYProgress, [0.12, 0.72], [-8, 220]);
  const card3Opacity = useTransform(scrollYProgress, [0.0, 0.55, 0.72], [1, 0.9, 0]);

  // Card 4: Bottom-Right -> Event Horizon (0,0)
  const card4X = useTransform(scrollYProgress, [0.15, 0.75], ["30vw", "0vw"]);
  const card4Y = useTransform(scrollYProgress, [0.15, 0.75], ["20vh", "0vh"]);
  const card4Scale = useTransform(scrollYProgress, [0.15, 0.75], [0.98, 0.12]);
  const card4Rotate = useTransform(scrollYProgress, [0.15, 0.75], [18, -190]);
  const card4Opacity = useTransform(scrollYProgress, [0.0, 0.58, 0.75], [1, 0.9, 0]);

  // Final Horizon Callout Reveal at progress [0.65 -> 0.95]
  const horizonMessageOpacity = useTransform(scrollYProgress, [0.65, 0.82], [0, 1]);
  const horizonMessageY = useTransform(scrollYProgress, [0.65, 0.82], [40, 0]);

  // Top Section Ticker Fade Out
  const tickerOpacity = useTransform(scrollYProgress, [0.0, 0.25], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[260vh] sm:h-[300vh] bg-black text-white"
    >
      {/* Sticky Fullscreen Cinematic Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* 1. Real-Time 3D WebGL Black Hole Accretion Scene */}
        <div className="absolute inset-0 z-0">
          <BlackHoleScene scrollProgress={scrollProgress} />
        </div>

        {/* 2. Top Minimalist Telemetry Ticker (Fades as singularity intensifies) */}
        <motion.div
          style={{ opacity: tickerOpacity }}
          className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between font-mono text-xs text-white/70 border-b border-white/10 pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span className="uppercase tracking-widest text-white font-semibold">
              RELATIVISTIC ACCRETION // 03
            </span>
            <span className="hidden sm:inline text-white/40">/</span>
            <span className="hidden sm:inline text-white/60 text-[11px]">
              GRAVITATIONAL LENSING SEQUENCE
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            <Orbit className="w-3.5 h-3.5 text-orange-400 animate-spin" />
            <span className="text-white/80">
              SCROLL PROGRESS: {Math.round(scrollProgress * 100)}%
            </span>
          </div>
        </motion.div>

        {/* 3. Infalling 3D Project Cards spiraling toward event horizon */}
        <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
          {/* Card 1: CareerOS v2 */}
          <motion.div
            style={{
              x: card1X,
              y: card1Y,
              scale: card1Scale,
              rotate: card1Rotate,
              opacity: card1Opacity,
            }}
            className="absolute w-[280px] sm:w-[360px] md:w-[420px] bg-neutral-900/90 border border-white/20 p-5 shadow-2xl backdrop-blur-md font-mono text-xs text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="text-orange-400 font-bold">01 // CAREEROS V2</span>
              <span className="text-[10px] bg-orange-500/20 text-orange-300 px-1.5 py-0.5 border border-orange-500/30">
                AGENTIC COPILOT
              </span>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-sans font-bold text-xl text-white">
                Human-in-the-Loop Architecture
              </div>
              <p className="text-[11px] text-white/70 font-light">
                State machine with AES-256-GCM token cryptography.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/10">
              <span>TypeScript · Express · MongoDB</span>
              <span className="text-orange-400">r → 0</span>
            </div>
          </motion.div>

          {/* Card 2: VirtualOffice */}
          <motion.div
            style={{
              x: card2X,
              y: card2Y,
              scale: card2Scale,
              rotate: card2Rotate,
              opacity: card2Opacity,
            }}
            className="absolute w-[280px] sm:w-[350px] md:w-[400px] bg-neutral-900/90 border border-white/20 p-5 shadow-2xl backdrop-blur-md font-mono text-xs text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="text-orange-400 font-bold">02 // VIRTUALOFFICE</span>
              <span className="text-[10px] bg-white/10 text-white/80 px-1.5 py-0.5 border border-white/20">
                ENTERPRISE SAAS
              </span>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-sans font-bold text-xl text-white">
                Healthcare & Accounting Modules
              </div>
              <p className="text-[11px] text-white/70 font-light">
                Doctor-patient telemed workflows & accounting controls.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/10">
              <span>Kyptronix LLP Attribution</span>
              <span className="text-orange-400">r → 0</span>
            </div>
          </motion.div>

          {/* Card 3: SpendWise */}
          <motion.div
            style={{
              x: card3X,
              y: card3Y,
              scale: card3Scale,
              rotate: card3Rotate,
              opacity: card3Opacity,
            }}
            className="absolute w-[280px] sm:w-[340px] md:w-[390px] bg-neutral-900/90 border border-white/20 p-5 shadow-2xl backdrop-blur-md font-mono text-xs text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="text-orange-400 font-bold">03 // SPENDWISE</span>
              <span className="text-[10px] bg-white/10 text-white/80 px-1.5 py-0.5 border border-white/20">
                FINANCIAL PLATFORM
              </span>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-sans font-bold text-xl text-white">
                JWT Auth & Isolated Data
              </div>
              <p className="text-[11px] text-white/70 font-light">
                MongoDB aggregation pipelines for category analytics.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/10">
              <span>Full-Stack Personal Product</span>
              <span className="text-orange-400">r → 0</span>
            </div>
          </motion.div>

          {/* Card 4: Polar Mission */}
          <motion.div
            style={{
              x: card4X,
              y: card4Y,
              scale: card4Scale,
              rotate: card4Rotate,
              opacity: card4Opacity,
            }}
            className="absolute w-[280px] sm:w-[350px] md:w-[400px] bg-neutral-900/90 border border-white/20 p-5 shadow-2xl backdrop-blur-md font-mono text-xs text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="text-orange-400 font-bold">04 // POLAR MISSION</span>
              <span className="text-[10px] bg-white/10 text-white/80 px-1.5 py-0.5 border border-white/20">
                FIGMA-TO-CODE
              </span>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-sans font-bold text-xl text-white">
                Arctic Exploration Interface
              </div>
              <p className="text-[11px] text-white/70 font-light">
                Design system tokens with high visual fidelity.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/10">
              <span>polarmission.io</span>
              <span className="text-orange-400">r → 0</span>
            </div>
          </motion.div>
        </div>

        {/* 4. Final Horizon Singularity Message (Reveals after cards pass the event horizon) */}
        <motion.div
          style={{
            opacity: horizonMessageOpacity,
            y: horizonMessageY,
          }}
          className="absolute z-30 max-w-2xl mx-4 px-8 py-10 rounded-xl bg-black/75 border border-white/20 backdrop-blur-xl text-center space-y-6 pointer-events-auto shadow-[0_0_80px_rgba(0,0,0,0.95)]"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 font-mono text-xs text-orange-400 uppercase tracking-widest backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            <span>Event Horizon Passed // Singularity</span>
          </div>

          <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.95]">
            Resilient Architectures <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-200 to-lime-300">
              Beyond The Singularity
            </span>
          </h2>

          <p className="text-sm md:text-base text-white/80 font-light max-w-lg mx-auto leading-relaxed">
            From deterministic candidate workflows to multi-tenant healthcare modules,
            I engineer resilient full-stack systems that withstand high complexity.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 font-mono text-xs">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold hover:bg-neutral-200 transition-colors uppercase tracking-wider shadow-lg active:scale-95"
            >
              <span>Initiate Collaboration</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-colors uppercase tracking-wider backdrop-blur-md active:scale-95"
            >
              <span>Inspect All 7 Systems</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

