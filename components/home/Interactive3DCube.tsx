"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface Interactive3DCubeProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  initialRotation?: { x: number; y: number; z: number };
  duration?: number;
  label?: string;
}

export function Interactive3DCube({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  initialRotation = { x: 10, y: -15, z: 5 },
  duration = 7,
  label = "3D Crystal Prism — hover or tap to rotate",
}: Interactive3DCubeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchActive, setIsTouchActive] = useState(false);
  const cubeRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isRotating = (isHovered || isTouchActive) && !shouldReduceMotion;

  const handleTouchToggle = () => {
    setIsTouchActive((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsTouchActive((prev) => !prev);
    }
  };

  return (
    // Layer 1: Positioning & Ambient Float Wrapper (Isolated from 3D transforms)
    <div className={cn("relative select-none", className)}>
      {/* Layer 2: 3D Perspective Container */}
      <div
        ref={cubeRef}
        role="button"
        tabIndex={0}
        aria-label={label}
        aria-pressed={isRotating}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleTouchToggle}
        onKeyDown={handleKeyDown}
        className="w-full h-full relative [perspective:800px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-lg"
      >
        {/* Layer 3: Interactive 3D Rotator */}
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          animate={
            isRotating
              ? {
                  rotateY: [initialRotation.y, initialRotation.y + 360],
                  rotateX: [
                    initialRotation.x,
                    initialRotation.x - 24,
                    initialRotation.x + 28,
                    initialRotation.x,
                  ],
                  rotateZ: [
                    initialRotation.z,
                    initialRotation.z + 14,
                    initialRotation.z - 10,
                    initialRotation.z,
                  ],
                }
              : {
                  rotateX: initialRotation.x,
                  rotateY: initialRotation.y,
                  rotateZ: initialRotation.z,
                }
          }
          transition={
            isRotating
              ? {
                  rotateY: { duration, repeat: Infinity, ease: "linear" },
                  rotateX: { duration, repeat: Infinity, ease: "easeInOut" },
                  rotateZ: { duration, repeat: Infinity, ease: "easeInOut" },
                }
              : {
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }
          }
          className="w-full h-full relative"
        >
          {/* Authentic Crystal Artwork Face */}
          <div
            className="w-full h-full relative [transform:translateZ(4px)] [backface-visibility:visible]"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              className={cn("object-contain drop-shadow-md", imageClassName)}
            />
          </div>

          {/* Subtle Specular Sheen (Glint that reacts dynamically during rotation) */}
          <div
            className={cn(
              "absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-500",
              isRotating ? "opacity-35" : "opacity-0"
            )}
            style={{
              transform: "translateZ(10px)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(206,255,26,0.15) 50%, transparent 100%)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
