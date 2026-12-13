"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  AnimatePresence,
} from "motion/react";
import { MascotSpeechBubble } from "./MascotSpeechBubble";
import { MascotRig } from "./MascotRig";
import { useMascotController } from "./useMascotController";

export function FlyingMascot() {
  const prefersReducedMotion = useReducedMotion();
  const mascotBoxRef = useRef<HTMLDivElement>(null);

  const {
    state,
    mascotCoords,
    isInitialized,
    isHomePosition,
    currentSurface,
    isDragging,
    particles,
    thrusterParticles,
    speechMessage,
    lookDirection,
    isOverlayActive,
    isHovered,
    setIsHovered,
    startDrag,
    updateDrag,
    endDrag,
    returnHome,
    handleHeadHover,
    handleBodyHover,
    handleHoverEnd,
    handleMascotClick,
    triggerExplicitClick,
    isActionLocked,
    updatePointerLook,
    dismissSpeech,
    wakeUp,
  } = useMascotController(prefersReducedMotion);

  // Pointer Proximity & Eye Tracking
  useEffect(() => {
    let lastClientX = 0;
    let lastClientY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;

      updateDrag(e.clientX, e.clientY);

      if (mascotBoxRef.current && !isDragging) {
        const rect = mascotBoxRef.current.getBoundingClientRect();
        updatePointerLook(lastClientX, lastClientY, rect);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      endDrag(e.clientX, e.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [isDragging, updateDrag, endDrag, updatePointerLook]);

  if (!isInitialized) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-visible select-none"
      aria-live="polite"
    >
      {/* Absolute Positioning Wrapper */}
      <motion.div
        ref={mascotBoxRef}
        animate={{
          x: mascotCoords.x,
          y: mascotCoords.y,
        }}
        transition={
          isDragging || state === "FLYING" || state === "WALKING"
            ? { duration: 0 }
            : prefersReducedMotion
            ? { duration: 0.2 }
            : { type: "spring", damping: 28, stiffness: 220, mass: 0.6 }
        }
        className="absolute top-0 left-0 pointer-events-none"
      >
        <div className="relative">
          {/* Speech / Thought Bubble */}
          <MascotSpeechBubble
            message={speechMessage}
            onDismiss={dismissSpeech}
          />

          {/* Interactive Robot Mascot Character */}
          <motion.div
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              triggerExplicitClick();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                triggerExplicitClick();
              }
            }}
            onMouseEnter={() => {
              setIsHovered(true);
              wakeUp();
            }}
            onMouseLeave={() => {
              handleHoverEnd();
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              startDrag(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDragging) {
                e.stopPropagation();
                updateDrag(e.clientX, e.clientY);
              }
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              endDrag(e.clientX, e.clientY);
            }}
            className={`relative block pointer-events-auto cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CEFF1A] rounded-2xl group transition-shadow ${
              isDragging
                ? "cursor-grabbing scale-105 shadow-2xl drop-shadow-2xl"
                : "hover:drop-shadow-md"
            }`}
            style={{
              touchAction: "none",
            }}
            aria-label="SK RAKIB Portfolio Mascot Companion: Pixel Robot. Drag me around, click to play."
            whileHover={
              prefersReducedMotion || isDragging || state === "JUMPING" || isActionLocked
                ? {}
                : {
                    scale: 1.05,
                    transition: {
                      type: "spring",
                      stiffness: 350,
                      damping: 18,
                    },
                  }
            }
          >
            {/* Mascot Container & 2D Rigged Puppet Artwork */}
            <div className="relative w-[92px] h-[95px] sm:w-[120px] sm:h-[124px] md:w-[145px] md:h-[150px] transition-transform">
              <MascotRig
                state={state}
                lookX={lookDirection.x}
                lookY={lookDirection.y}
                isHovered={isHovered}
                isOverlayActive={isOverlayActive || isHovered}
                prefersReducedMotion={!!prefersReducedMotion}
                onHeadHover={handleHeadHover}
                onBodyHover={handleBodyHover}
              />
            </div>

            {/* Jet Thruster Particles (during FLYING) */}
            <AnimatePresence>
              {thrusterParticles.map((tp) => (
                <motion.div
                  key={tp.id}
                  initial={{ opacity: 0.9, scale: 1, x: tp.x, y: tp.y }}
                  animate={{
                    opacity: 0,
                    scale: 0.2,
                    x: tp.x + tp.vx * 8,
                    y: tp.y + tp.vy * 8,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute pointer-events-none rounded-full"
                  style={{
                    width: tp.size,
                    height: tp.size,
                    backgroundColor: tp.color,
                    boxShadow: `0 0 6px ${tp.color}`,
                  }}
                />
              ))}
            </AnimatePresence>

            {/* Click Reaction Particles */}
            <AnimatePresence>
              {particles.map((particle) => (
                <motion.div
                  key={particle.id}
                  initial={{ opacity: 0, scale: 0.4, y: 0, x: particle.x }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: particle.scale,
                    y: particle.y,
                    x: particle.targetX,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.6,
                    times: [0, 0.2, 0.7, 1],
                    ease: "easeOut",
                  }}
                  className="absolute top-2 right-2 pointer-events-none z-30 font-mono font-bold select-none"
                  aria-hidden="true"
                >
                  {particle.type === "heart" && (
                    <div className="bg-[#CEFF1A] text-[#0B0B0B] text-xs font-bold px-2 py-1 rounded-full shadow-md flex items-center gap-1 border border-black/20">
                      <span>💚</span>
                    </div>
                  )}
                  {particle.type === "exclamation" && (
                    <div className="bg-[#1677F2] text-white text-xs font-bold px-2 py-1 rounded-full shadow-md flex items-center gap-1 border border-black/20">
                      <span>!</span>
                    </div>
                  )}
                  {particle.type === "sleep_z" && (
                    <span className="text-[#CEFF1A] font-mono text-base font-bold drop-shadow">
                      Zzz...
                    </span>
                  )}
                  {particle.type === "sparkle" && (
                    <span className="text-[#CEFF1A] text-lg drop-shadow-md">
                      ✦
                    </span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Discreet "Return Home" Action Pill when away from corner (positioned cleanly below, zero overlap) */}
          <AnimatePresence>
            {!isHomePosition && !isDragging && (
              <motion.button
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  returnHome();
                }}
                className="absolute top-[102%] left-1/2 -translate-x-1/2 mt-2 pointer-events-auto bg-[#0E1015]/95 hover:bg-[#0E1015] text-[#CEFF1A] text-[11px] font-mono px-3 py-1 rounded-full shadow-xl border border-[#CEFF1A]/40 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer backdrop-blur-md whitespace-nowrap z-40"
                title="Return robot to bottom-right corner"
              >
                <span>🏠</span>
                <span>Return Home</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
