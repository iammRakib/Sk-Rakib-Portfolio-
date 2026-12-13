"use client";

import { useId } from "react";
import { MascotState } from "./types";

interface MascotVisorScreenProps {
  state: MascotState;
  lookX: number; // -1 to 1 (horizontal look direction)
  lookY: number; // -1 to 1 (vertical look direction)
  isOverlayActive: boolean;
  isHovered?: boolean;
}

export function MascotVisorScreen({
  state,
  lookX,
  lookY,
  isOverlayActive,
  isHovered = false,
}: MascotVisorScreenProps) {
  const filterId = useId();

  // Pixel eye look offsets (max ±8px horizontal, ±5px vertical in 200x120 space)
  const offsetX = Math.max(-8, Math.min(8, lookX * 8));
  const offsetY = Math.max(-5, Math.min(5, lookY * 5));

  const isBlink = state === "BLINK" || state === "BLINKING";
  const isSleeping = state === "SLEEPING";
  const isHappy =
    state === "HAPPY" ||
    state === "WAVING" ||
    state === "CELEBRATING" ||
    state === "SITTING" ||
    state === "SITTING_SWINGING_LEGS" ||
    (isHovered && state !== "JUMPING");
  const isSurprised =
    state === "SURPRISED" ||
    state === "PICKED_UP" ||
    state === "DRAGGING" ||
    state === "JUMPING";
  const isCurious =
    state === "CURIOUS" || state === "POINTING" || state === "THINKING";
  const isSpeaking = state === "SPEAKING";

  return (
    <div
      className={`absolute top-[33.5%] left-[35.2%] w-[32.8%] h-[18%] rounded-[10px] sm:rounded-[14px] md:rounded-[16px] overflow-hidden pointer-events-none transition-opacity duration-200 ${
        isOverlayActive ? "opacity-100" : "opacity-0"
      }`}
      style={{
        backgroundColor: "#1A202D",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 120"
        className="w-full h-full"
        style={{
          shapeRendering: "crispEdges",
          imageRendering: "pixelated",
        }}
      >
        <defs>
          <filter id={`neon-glow-${filterId}`}>
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="1.5"
              floodColor="#CEFF1A"
              floodOpacity="0.75"
            />
          </filter>
        </defs>

        {/* 1. BLINK STATE: Thin horizontal pixel bars */}
        {isBlink && (
          <g fill="#CEFF1A" filter={`url(#neon-glow-${filterId})`}>
            <rect x="36" y="56" width="46" height="8" rx="2" />
            <rect x="118" y="56" width="46" height="8" rx="2" />
          </g>
        )}

        {/* 2. SLEEPING STATE: Downward closed gentle eyes (u u) */}
        {isSleeping && (
          <g
            stroke="#CEFF1A"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            filter={`url(#neon-glow-${filterId})`}
          >
            <path d="M 38 52 Q 58 72 78 52" />
            <path d="M 122 52 Q 142 72 162 52" />
          </g>
        )}

        {/* 3. HAPPY / WAVING / CELEBRATING: (^ ^) + blush */}
        {isHappy && (
          <g>
            <g
              stroke="#CEFF1A"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              filter={`url(#neon-glow-${filterId})`}
            >
              <path d="M 36 64 Q 58 38 80 64" />
              <path d="M 120 64 Q 142 38 164 64" />
            </g>
            <g
              stroke="#FF7AA2"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.9"
            >
              <line x1="38" y1="84" x2="48" y2="76" />
              <line x1="48" y1="84" x2="58" y2="76" />
              <line x1="142" y1="84" x2="152" y2="76" />
              <line x1="152" y1="84" x2="162" y2="76" />
            </g>
          </g>
        )}

        {/* 4. SURPRISED / PICKED_UP / DRAGGING / JUMPING: Wide open ovals (O O) with happy blush during jump */}
        {isSurprised && (
          <g
            stroke="#CEFF1A"
            strokeWidth="8"
            fill="none"
            transform={`translate(${offsetX * 0.5}, ${offsetY * 0.5})`}
            filter={`url(#neon-glow-${filterId})`}
          >
            <ellipse cx="58" cy="56" rx="20" ry="26" />
            <ellipse cx="142" cy="56" rx="20" ry="26" />
            {state === "JUMPING" && (
              <g
                stroke="#FF7AA2"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.95"
              >
                <line x1="38" y1="84" x2="48" y2="76" />
                <line x1="48" y1="84" x2="58" y2="76" />
                <line x1="142" y1="84" x2="152" y2="76" />
                <line x1="152" y1="84" x2="162" y2="76" />
              </g>
            )}
          </g>
        )}

        {/* 5. CURIOUS / POINTING / THINKING: Inquisitive eyes */}
        {isCurious && (
          <g
            stroke="#CEFF1A"
            strokeWidth="8"
            fill="none"
            filter={`url(#neon-glow-${filterId})`}
          >
            <ellipse cx="56" cy="54" rx="22" ry="26" />
            <ellipse cx="140" cy="58" rx="15" ry="17" />
          </g>
        )}

        {/* 6. SPEAKING STATE: Digital soundwave equalizer */}
        {isSpeaking && (
          <g
            stroke="#CEFF1A"
            strokeWidth="7"
            strokeLinecap="round"
            filter={`url(#neon-glow-${filterId})`}
          >
            <path d="M 38 60 Q 58 36 78 60" fill="none" strokeWidth="8" />
            <line x1="120" y1="42" x2="120" y2="72" />
            <line x1="134" y1="32" x2="134" y2="82" />
            <line x1="148" y1="46" x2="148" y2="68" />
            <line x1="162" y1="36" x2="162" y2="78" />
          </g>
        )}

        {/* 7. WATCHING / IDLE / WALKING / RUNNING / FLYING / LANDING / STANDING */}
        {!isBlink &&
          !isSleeping &&
          !isHappy &&
          !isSurprised &&
          !isCurious &&
          !isSpeaking && (
            <g
              transform={`translate(${offsetX}, ${offsetY})`}
              filter={`url(#neon-glow-${filterId})`}
            >
              <path
                d="M 40 34 L 72 58 L 40 82"
                stroke="#CEFF1A"
                strokeWidth="9.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M 122 64 Q 144 38 166 64"
                stroke="#CEFF1A"
                strokeWidth="9.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}
      </svg>
    </div>
  );
}
