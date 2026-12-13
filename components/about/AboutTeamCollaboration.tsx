"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

export function AboutTeamCollaboration() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.25, 1, 1, 0.45]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.975, 1, 1, 0.985]
  );

  return (
    <section
      className="pt-2 pb-12 sm:pb-16 relative"
      aria-labelledby="team-collaboration-heading"
    >
      {/* Centered Section Intro */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-8 sm:mb-10"
      >
        <span className="font-caveat text-xl sm:text-2xl text-ink-muted font-bold block mb-1.5">
          about me!
        </span>
        <span className="inline-block bg-canvas-pure border-[1.5px] border-ink px-5 py-1 rounded-full font-mono text-xs font-bold tracking-wider uppercase text-ink shadow-2xs transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
          WHAT&apos;S UP
        </span>
      </motion.div>

      {/* Left-aligned Heading */}
      <motion.h2
        id="team-collaboration-heading"
        initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="font-sans font-black uppercase tracking-tight text-2xl sm:text-[28px] text-ink mb-4"
      >
        TEAM COLLABORATION
      </motion.h2>

      {/* Full-Width Rounded Card Container with Scroll-Linked Depth & Hover Lift */}
      <motion.div
        ref={cardRef}
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: scrollOpacity, scale: scrollScale }
        }
      >
        <motion.div
          data-mascot-surface
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -4,
                  transition: { duration: 0.3, ease: "easeOut" },
                }
          }
          className="group/collab relative rounded-3xl border-[1.5px] border-ink bg-canvas-pure p-6 sm:p-8 md:p-10 shadow-[0_5px_0_#CEFF1A] hover:shadow-[0_10px_0_#CEFF1A] transition-shadow duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-6 lg:gap-8 items-center">
            {/* Left Column: Lime Team Icon Box + Story Text */}
            <div className="md:col-span-6 lg:col-span-7 flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
              {/* Rounded Lime Icon Box with Sparkle Lines */}
              <div className="relative shrink-0 mt-1">
                {/* Two small hand-drawn sparkle lines at top-right corner */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-cobalt absolute -top-2.5 -right-4 pointer-events-none transition-transform duration-300 group-hover/collab:scale-110 group-hover/collab:rotate-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 12L11 4" />
                  <path d="M9 17L19 13" />
                </svg>

                <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] bg-lime border-[1.5px] border-ink rounded-xl -rotate-3 flex items-center justify-center shadow-[2px_3px_0_rgba(16,17,20,0.12)] transition-transform duration-300 group-hover/collab:rotate-0 group-hover/collab:scale-105">
                  {/* Minimal 3-person team icon */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 32"
                    className="w-9 h-8 text-ink"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {/* Center person */}
                    <circle cx="18" cy="9.5" r="3.5" />
                    <path d="M12.5 23v-2.2a5.5 5.5 0 0 1 11 0V23" />
                    {/* Left person */}
                    <circle cx="8.5" cy="12" r="2.75" />
                    <path d="M4 23v-1.7a4.3 4.3 0 0 1 6.5-3.7" />
                    {/* Right person */}
                    <circle cx="27.5" cy="12" r="2.75" />
                    <path d="M32 23v-1.7a4.3 4.3 0 0 0-6.5-3.7" />
                  </svg>
                </div>
              </div>

              {/* Exact Story Text */}
              <p className="font-sans-premium text-[15px] sm:text-[17px] leading-[1.6] text-ink">
                <strong className="font-bold">90 days</strong>, one amazing
                team, and more bugs than I can count. We got stuck,{" "}
                <strong className="font-bold">
                  asked &ldquo;wait, why is this broken?&rdquo;
                </strong>
                , fixed it together, and somehow shipped real stuff. The
                certificate looks great, but the real prize was a team that made
                me better every single day.
              </p>
            </div>

            {/* Right Column: Radiating Accent Lines + Tilted Polaroid */}
            <div className="md:col-span-6 lg:col-span-5 flex items-center justify-center md:justify-end gap-3 lg:gap-5">
              {/* Three small hand-drawn radiating accent lines pointing toward polaroid */}
              <svg
                aria-hidden="true"
                viewBox="0 0 38 36"
                className="hidden sm:block w-7 lg:w-9 h-7 lg:h-9 text-ink shrink-0 -mt-8 transition-transform duration-300 group-hover/collab:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M6 6L30 13" />
                <path d="M4 18L31 19" />
                <path d="M9 30L30 25" />
              </svg>

              {/* Tilted White Polaroid Photo Frame with Gentle Float & Hover Zoom */}
              <motion.figure
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [-2, 3, -2], rotate: [3, 2.2, 3] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 5.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotate: 0,
                        scale: 1.03,
                        y: -4,
                        transition: { duration: 0.3, ease: "easeOut" },
                      }
                }
                className="group/photo relative bg-white p-2.5 pb-4 rounded-xs border border-ink/15 shadow-[0_14px_32px_rgba(16,17,20,0.14)] hover:shadow-xl transition-shadow duration-300 w-52 sm:w-56 lg:w-64 shrink-0"
              >
                {/* Translucent Home surface washi-tape strip */}
                <div
                  aria-hidden="true"
                  className="w-16 sm:w-20 h-5 sm:h-6 bg-surface/90 border border-ink/20 backdrop-blur-[1px] absolute -top-2.5 -right-3 rotate-[24deg] z-20 shadow-2xs pointer-events-none"
                />

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <Image
                    src="/images/kyp_intern.jpeg"
                    alt="SK Rakib holding internship completion certificate with team"
                    fill
                    sizes="(max-width: 768px) 224px, 256px"
                    className="object-cover object-[50%_42%] transition-transform duration-500 ease-out group-hover/photo:scale-[1.04]"
                  />
                </div>

                <figcaption className="mt-2.5 text-center font-caveat text-lg sm:text-xl font-bold text-ink">
                  3-month internship!
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
