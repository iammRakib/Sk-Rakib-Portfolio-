"use client";

import Image from "next/image";
import { motion, TargetAndTransition } from "framer-motion";
import { MascotState } from "./types";
import { MascotVisorScreen } from "./MascotVisorScreen";
import { MascotArmOverlay } from "./MascotArmOverlay";

interface MascotRigProps {
  state: MascotState;
  lookX: number;
  lookY: number;
  isHovered: boolean;
  isOverlayActive: boolean;
  prefersReducedMotion: boolean;
  onHeadHover?: () => void;
  onBodyHover?: () => void;
}

export function MascotRig({
  state,
  lookX,
  lookY,
  isHovered,
  isOverlayActive,
  prefersReducedMotion,
  onHeadHover,
  onBodyHover,
}: MascotRigProps) {
  // Transform origin based on movement physics
  const getTransformOrigin = (): string => {
    // 1. Ground anchor for jumping push-off, landing compression, and walking strides
    if (
      state === "JUMPING" ||
      state === "LANDING" ||
      state === "WALKING" ||
      state === "RUNNING"
    ) {
      return "50% 90%";
    }
    // 2. Flight center of mass
    if (state === "FLYING") return "50% 60%";
    // 3. Natural body anchor (arm overlay handles independent shoulder pivot at 28% 88%)
    return "50% 85%";
  };

  // Fluid CSS physics & locomotion animations on unified character container
  const getMascotPhysicsAnimation = (): TargetAndTransition => {
    if (prefersReducedMotion) return { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1 };

    // 1. Walking: Continuous horizontal step shuffle, alternating foot bobbing & ground tilts
    if (state === "WALKING") {
      return {
        x: [0, 6, 0, -6, 0],
        y: [0, -6, 0, -6, 0],
        rotate: [-4, 4, -4, 4, 0],
        scaleY: [1, 1.02, 0.98, 1.02, 1],
        scaleX: [1, 0.98, 1.02, 0.98, 1],
        transition: {
          duration: 0.72,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };
    }

    // 2. Running: Higher frequency vertical bob & forward body tilt
    if (state === "RUNNING") {
      return {
        x: [0, 8, 0, -8, 0],
        y: [0, -8, 0, -8, 0],
        rotate: [6, 12, 6, 12, 6],
        scaleY: [1, 1.04, 0.96, 1.04, 1],
        scaleX: [1, 0.96, 1.04, 0.96, 1],
        transition: {
          duration: 0.38,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };
    }

    // 3. Dynamic Hand Gestures (Waving): Body remains upright and stable (no whole-body tilting!)
    const isWavingActive =
      state === "WAVING" ||
      (isHovered &&
        state !== "JUMPING" &&
        state !== "PICKED_UP" &&
        state !== "DRAGGING" &&
        state !== "FLYING");

    if (isWavingActive) {
      return {
        x: 0,
        y: [0, -2, 0],
        rotate: 0, // Upper body remains stable; arm overlay executes independent shoulder waving
        scaleX: 1,
        scaleY: 1,
        transition: {
          y: { duration: 0.85, repeat: Infinity, ease: "easeInOut" as const },
          rotate: { duration: 0.45, ease: "easeOut" as const },
        },
      };
    }

    // 4. 3-Stage Physics Jump:
    // Stage 1 (0–100ms): Crouch compression (translateY: 4px, scaleY: 0.82, scaleX: 1.12)
    // Stage 2 (100–400ms): Upward launch (translateY: -50px, scaleY: 1.18, scaleX: 0.86)
    // Stage 3 (400–650ms): Impact squash (translateY: 0, scaleY: 0.88, scaleX: 1.08) before restoring to 1.0
    if (state === "JUMPING") {
      return {
        x: 0,
        y: [0, 4, -50, 0, 0],
        scaleY: [1, 0.82, 1.18, 0.88, 1],
        scaleX: [1, 1.12, 0.86, 1.08, 1],
        transition: {
          duration: 0.65,
          times: [0, 0.154, 0.615, 0.862, 1],
          ease: "easeOut" as const,
        },
      };
    }

    // 5. Landing: Impact squash compression and elastic spring back to 1.0
    if (state === "LANDING") {
      return {
        y: [0, 4, -2, 0],
        scaleY: [1, 0.88, 1.05, 1],
        scaleX: [1, 1.08, 0.96, 1],
        transition: {
          duration: 0.38,
          times: [0, 0.35, 0.7, 1],
          ease: "easeOut" as const,
        },
      };
    }

    // 6. Flying: Aerodynamic forward tilt into trajectory & gentle float
    if (state === "FLYING") {
      return {
        rotate: 15,
        y: [0, -5, 0],
        transition: {
          y: { duration: 0.9, repeat: Infinity, ease: "easeInOut" as const },
          rotate: { duration: 0.25 },
        },
      };
    }

    // 7. Sitting / Perched: Calm lowered rest with subtle breathing sway
    if (state === "SITTING" || state === "SITTING_SWINGING_LEGS") {
      return {
        y: 6,
        rotate: state === "SITTING_SWINGING_LEGS" ? [-2.5, 2.5, -2.5] : 0,
        scaleY: [1, 1.02, 1],
        transition: {
          rotate: { duration: 1.8, repeat: Infinity, ease: "easeInOut" as const },
          scaleY: { duration: 2.2, repeat: Infinity, ease: "easeInOut" as const },
          y: { duration: 0.3 },
        },
      };
    }

    // 8. Picked Up / Dragging: Lifted floating posture with gentle air sway
    if (state === "PICKED_UP" || state === "DRAGGING") {
      return {
        y: -4,
        scale: 1.05,
        rotate: [-2, 2, -2],
        transition: {
          rotate: { duration: 1.1, repeat: Infinity, ease: "easeInOut" as const },
          scale: { duration: 0.2 },
          y: { duration: 0.2 },
        },
      };
    }

    // 9. Celebrating: High-energy combo bounce & celebration
    if (state === "CELEBRATING") {
      return {
        y: [0, -10, 0, -10, 0],
        rotate: [-6, 6, -6, 6, 0],
        scale: [1, 1.08, 1, 1.08, 1],
        transition: {
          duration: 0.55,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };
    }

    // 10. Curious / Thinking / Pointing: Inquisitive head tilt
    if (state === "CURIOUS" || state === "THINKING" || state === "POINTING") {
      return {
        rotate: -7,
        y: -2,
        transition: { duration: 0.35, ease: "easeOut" as const },
      };
    }

    // 11. Sleeping: Deep slow breathing cycle
    if (state === "SLEEPING") {
      return {
        y: [0, 2, 0],
        scaleY: [1, 0.96, 1],
        scaleX: [1, 1.02, 1],
        transition: {
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };
    }

    // 12. Default Idle / Watching / Standing: Gentle organic breathing & smooth resting return
    return {
      x: 0,
      y: [0, -2.5, 0],
      rotate: 0,
      scaleX: 1,
      scaleY: 1,
      transition: {
        x: { duration: 0.35, ease: "easeOut" as const },
        rotate: { duration: 0.45, ease: "easeOut" as const },
        y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" as const },
        scaleX: { duration: 0.35, ease: "easeOut" as const },
        scaleY: { duration: 0.35, ease: "easeOut" as const },
      },
    };
  };

  const isWavingActive =
    state === "WAVING" ||
    (isHovered &&
      state !== "JUMPING" &&
      state !== "PICKED_UP" &&
      state !== "DRAGGING" &&
      state !== "FLYING");

  return (
    <div className="relative w-full h-full select-none">
      {/* Invisible Head vs Body Split Hover Zones */}
      <div
        className="absolute top-0 left-0 w-full h-[50%] z-30 cursor-pointer"
        onMouseEnter={onHeadHover}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-full h-[50%] z-30 cursor-pointer"
        onMouseEnter={onBodyHover}
        aria-hidden="true"
      />

      {/* SVG Mask Definition to hide static base arm when dynamic waving overlay is active */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <mask id="mascot-waving-body-clip" maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="white" />
            {isWavingActive && (
              <rect x="0.67" y="0.57" width="0.14" height="0.13" fill="black" />
            )}
          </mask>
        </defs>
      </svg>

      {/* Unified Mascot Container with Fluid Physics & Locomotion Transforms */}
      <motion.div
        className="relative w-full h-full"
        style={{ transformOrigin: getTransformOrigin() }}
        animate={getMascotPhysicsAnimation()}
      >
        {/* Single Pristine Base Asset (Masked dynamically only at waving socket during wave gestures) */}
        <Image
          src="/images/flying-mascot.png"
          alt="SK RAKIB AI Pet Mascot"
          width={647}
          height={668}
          priority
          className="w-full h-auto select-none pointer-events-none drop-shadow-sm"
          style={{
            imageRendering: "pixelated",
            mask: isWavingActive ? "url(#mascot-waving-body-clip)" : undefined,
            WebkitMask: isWavingActive ? "url(#mascot-waving-body-clip)" : undefined,
          }}
        />

        {/* Dynamic SVG Visor Screen Overlay */}
        <MascotVisorScreen
          state={state}
          lookX={lookX}
          lookY={lookY}
          isOverlayActive={isOverlayActive}
          isHovered={isHovered}
        />

        {/* Independent Overlaid Pixel-Art Arm Waving Gesture */}
        <MascotArmOverlay isWaving={isWavingActive} />
      </motion.div>
    </div>
  );
}
