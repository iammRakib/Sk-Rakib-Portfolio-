"use client";

import { motion, AnimatePresence } from "motion/react";
import { MascotContextMessage } from "./types";

interface MascotSpeechBubbleProps {
  message: MascotContextMessage | null;
  onDismiss: () => void;
}

export function MascotSpeechBubble({
  message,
  onDismiss,
}: MascotSpeechBubbleProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="absolute -top-16 sm:-top-20 right-0 sm:right-2 z-50 pointer-events-auto max-w-[240px] sm:max-w-[280px]"
        >
          <div className="relative bg-[#0E1015]/95 text-white backdrop-blur-md border border-[#CEFF1A]/40 shadow-xl rounded-2xl p-3 pr-7 select-none">
            {/* Small pointer tail at bottom */}
            <div className="absolute -bottom-1.5 right-8 w-3 h-3 bg-[#0E1015] border-r border-b border-[#CEFF1A]/40 rotate-45" />

            <div className="flex items-start gap-2">
              {message.emoji && (
                <span className="text-base shrink-0 leading-none mt-0.5">
                  {message.emoji}
                </span>
              )}
              <div className="flex flex-col">
                <span className="font-mono text-[11px] sm:text-xs text-white font-medium leading-snug">
                  {message.text}
                </span>
                {message.subtext && (
                  <span className="font-sans text-[10px] text-white/70 font-light mt-0.5 leading-tight">
                    {message.subtext}
                  </span>
                )}
              </div>
            </div>

            {/* Quick dismiss button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss();
              }}
              className="absolute top-2 right-2 text-white/40 hover:text-white font-mono text-[10px] px-1 focus:outline-none"
              aria-label="Dismiss companion message"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

