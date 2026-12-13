"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, Mail } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { siteConfig } from "@/data/site-config";

interface AboutHeroProps {
  onDownloadResume: () => void;
}

export function AboutHero({ onDownloadResume }: AboutHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mouse parallax tracking matching ContactHero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const parallaxX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const parallaxRotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);
  const parallaxRotateX = useTransform(springY, [-0.5, 0.5], [2.5, -2.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="text-center pt-4 sm:pt-6 pb-10 sm:pb-14 relative"
    >
      {/* Top Micro-Tags */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-2.5"
      >
        <span className="bg-surface text-ink border border-ink/20 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xs">
          MADE THINGS
        </span>
        <span className="bg-lime/45 text-ink border border-ink/20 px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xs">
          SWEAT THE DETAILS
        </span>
      </motion.div>

      {/* Handwritten Script Label */}
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="font-caveat text-xl sm:text-2xl text-ink-muted font-bold mb-4"
      >
        ~ my name is ~
      </motion.p>

      {/* Nameplate Card with Offset Frame, 3D Parallax & Floating Pills */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        style={{ perspective: 1000 }}
        className="relative max-w-[540px] mx-auto my-3 px-3 sm:px-0"
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  x: parallaxX,
                  y: parallaxY,
                  rotateX: parallaxRotateX,
                  rotateY: parallaxRotateY,
                }
          }
          className="relative"
        >
          {/* Thin offset dark-outlined frame behind nameplate */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-2.5 -left-2.5 right-3 bottom-2.5 border-[1.25px] border-ink/35 rounded-2xl pointer-events-none"
          />

          {/* Nameplate Card */}
          <motion.div
            data-mascot-surface
            animate={shouldReduceMotion ? undefined : { y: [-2, 3, -2] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
            }
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -4,
                    boxShadow: "4px 6px 0px rgba(16,17,20,0.16)",
                    transition: { duration: 0.25, ease: "easeOut" },
                  }
            }
            className="relative z-10 bg-canvas-pure border-[1.5px] border-ink rounded-2xl px-6 sm:px-12 py-6 sm:py-7 shadow-[2px_3px_0px_rgba(16,17,20,0.12)] transition-shadow duration-300"
          >
            <h1 className="font-minecraft text-4xl sm:text-6xl md:text-[62px] font-bold tracking-[0.04em] text-ink uppercase leading-none select-none">
              {siteConfig.name}
            </h1>

            <p className="mt-3.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-ink-muted font-medium">
              OPEN TO NEW WORK AND GOOD PRODUCTS
            </p>
          </motion.div>

          {/* Bottom-left overlapping tilted Lime pill */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 4.2,
                    delay: 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            whileHover={
              shouldReduceMotion
                ? undefined
                : { scale: 1.07, rotate: -2, transition: { duration: 0.2 } }
            }
            className="absolute -bottom-3 left-1 sm:-left-10 -rotate-[5deg] z-20"
          >
            <span className="inline-block bg-lime text-ink border-[1.5px] border-ink px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-bold tracking-wide uppercase shadow-[1.5px_1.5px_0px_#101114] cursor-default select-none">
              WEB-DEVELOPER &amp; DESIGNER
            </span>
          </motion.div>

          {/* Top-right overlapping tilted Cobalt pill */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [2.5, -2.5, 2.5] }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 3.9,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            whileHover={
              shouldReduceMotion
                ? undefined
                : { scale: 1.07, rotate: 2, transition: { duration: 0.2 } }
            }
            className="absolute -top-3 right-1 sm:-right-8 rotate-[5deg] z-20"
          >
            <span className="inline-block bg-cobalt text-canvas px-3 py-1 rounded-md border-[1.5px] border-ink text-[10px] sm:text-[11px] font-mono font-bold tracking-wide uppercase shadow-[1.5px_1.5px_0px_#101114] cursor-default select-none">
              THE RAKIB : 01
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Main Two-Line Tagline in Minecraft Pixel Font */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="mt-11 sm:mt-12 max-w-3xl mx-auto px-2"
      >
        <h2 className="font-minecraft text-[21px] sm:text-[30px] md:text-[34px] text-ink leading-[1.35] tracking-[0.02em] uppercase">
          <span className="block">I DESIGN &amp; ENGINEER SOFTWARE</span>
          <span className="block">
            THAT GETS OUT OF YOUR WAY <span aria-hidden="true">🎯</span>
          </span>
        </h2>

        {/* Centered Subtitle */}
        <p className="mt-4 max-w-xl mx-auto text-sm sm:text-[15px] text-ink-muted leading-relaxed font-sans-premium">
          Product-minded developer who turns complex ideas into useful, scalable
          products that solve real problems, create impact, and are fast &amp;
          intuitive to use.
        </p>
      </motion.div>

      {/* Side-by-Side CTA Pills */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
      >
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-ink hover:bg-ink/90 text-canvas px-6 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-xs hover:shadow-md"
          >
            <Mail
              className="w-3.5 h-3.5 text-lime transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="hover-underline-rtl">CONTACT ME</span>
          </Link>
        </motion.div>

        <motion.button
          type="button"
          onClick={onDownloadResume}
          whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="group inline-flex items-center gap-2 bg-canvas-pure hover:bg-surface text-ink border-[1.5px] border-ink px-6 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer shadow-xs hover:shadow-md"
        >
          <ArrowDown
            className="w-3.5 h-3.5 text-ink transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
          <span className="hover-underline-rtl">DOWNLOAD RESUME</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
