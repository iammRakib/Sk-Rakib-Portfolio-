"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site-config";

export function AboutWhoIAmCard() {
  const shouldReduceMotion = useReducedMotion();

  const socials = [
    {
      name: "GitHub",
      href: siteConfig.socials.github,
      ariaLabel: "github.com/iammRakib",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: siteConfig.socials.linkedin,
      ariaLabel: "linkedin.com/in/skrakib007",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3m1.39 9.74v-8.37H5.07v8.37h2.78z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: "https://x.com",
      ariaLabel: "X Profile",
      icon: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      ariaLabel: "Instagram Profile",
      icon: (
        <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "Behance",
      href: "https://behance.net",
      ariaLabel: "Behance Profile",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.659 0-6-2.582-6-6 0-3.657 2.384-6 6-6 3.582 0 5.794 2.457 5.794 5.918 0 .408-.035.816-.098 1.182h-8.795c.089 1.776 1.404 3.033 3.255 3.033 1.488 0 2.434-.698 2.871-1.133h1.699zm-4.887-6.222c-1.341 0-2.378.892-2.617 2.355h5.176c-.085-1.428-1.15-2.355-2.559-2.355zm-14.839 8.222h-4v-12h4.5c2.485 0 4.5 1.791 4.5 4 0 1.202-.556 2.279-1.432 3.036 1.161.769 1.932 2.052 1.932 3.514 0 2.458-2.015 4.45-5.5 4.45zm-1.5-7.5h2c1.381 0 2.5-1.119 2.5-2.5s-1.119-2.5-2.5-2.5h-2v5zm0 2.5v5.5h2.5c1.657 0 3-1.343 3-3s-1.343-2.5-3-2.5h-2.5z" />
        </svg>
      ),
    },
    {
      name: "Dribbble",
      href: "https://dribbble.com",
      ariaLabel: "Dribbble Profile",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.312c-.407-.084-2.428-.482-4.671-.248-.126-.296-.255-.595-.39-.894a20.08 20.08 0 0 0 3.131-4.17zm-5.068-1.748c1.674 1.127 2.923 2.766 3.573 4.675-2.124-.22-4.041.137-4.225.174a27.14 27.14 0 0 0-2.327-4.027 8.536 8.536 0 0 1 2.979-.822zM9.41 5.92c.691 1.189 1.482 2.528 2.302 3.931-3.23 1.01-6.19 1.03-6.49 1.03a8.52 8.52 0 0 1 4.188-4.961zm-5.83 6.945c.34 0 3.65-.03 7.15-1.17.24.52.47 1.04.68 1.55-4.42 1.34-6.39 4.39-6.49 4.55a8.498 8.498 0 0 1-1.34-4.93zm9.14 7.625c-1.57.51-3.24.57-4.83.17.15-.31 1.76-3.29 6.27-4.7 1.09 2.82 1.56 5.33 1.63 5.73-.97.43-2.01.69-3.07.72zm4.36-2.17c-.12-.66-.63-3.04-1.67-5.74 2.05-.29 3.86.07 4.24.16a8.53 8.53 0 0 1-2.57 5.58z" />
        </svg>
      ),
    },
  ];

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 lg:px-18 pt-4 pb-16 sm:pb-24 overflow-hidden"
      aria-label="Let's Build Something Exceptional"
    >
      {/* Container with relative overflow for emerging electric blue wave */}
      <div className="relative">
        {/* Electric blue curved shape emerging from the lower-right edge with gentle pulse */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.65, 0.88, 0.65],
                  scale: [1, 1.06, 1],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="absolute -bottom-6 -right-6 w-48 sm:w-64 h-36 sm:h-48 rounded-full bg-[#1E6BFF] blur-2xl opacity-80 pointer-events-none z-0"
          style={{
            transform: "rotate(-15deg)",
          }}
        />

        {/* The Black CTA Container: Exactly matching Contact page style, height & padding */}
        <div className="relative z-10 rounded-[28px] sm:rounded-[36px] bg-[#0B0B0B] text-white p-8 sm:p-12 md:p-14 overflow-hidden border border-black/20 shadow-2xl group/cta">
          {/* Subtle interior glowing blue wave accent */}
          <div className="absolute -bottom-2 -right-2 w-64 sm:w-80 md:w-96 h-24 sm:h-32 pointer-events-none opacity-80 z-0">
            <Image
              src="/images/about-cta-blue-glow.png"
              alt=""
              fill
              className="object-contain object-bottom-right"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: LET'S BUILD SOMETHING EXCEPTIONAL. with Animated Lime Underline */}
            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-sans font-black italic tracking-tight text-4xl sm:text-6xl md:text-[4.2rem] lg:text-[4.6rem] leading-[0.92] text-white uppercase select-none">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                EXCEPTIONAL.
              </h2>

              {/* Distinctive Lime Double-Stroke Underline with Draw-In Reveal */}
              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left center" }}
                className="relative w-48 sm:w-60 md:w-72 h-5 sm:h-6 select-none pointer-events-none mt-1"
              >
                <Image
                  src="/images/about-cta-underline.png"
                  alt=""
                  width={280}
                  height={28}
                  className="w-full h-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Right: Message & Action CTA + Outlined Social Icon Row */}
            <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-10 space-y-6">
              {/* Supporting Copy */}
              <div className="flex items-start justify-between gap-4 group/msg">
                <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                  Have a project, idea, or opportunity in mind?<br />
                  Let&apos;s turn it into a real product together.
                </p>
                <Link
                  href="/contact"
                  className="text-[#E2FC07] text-xl font-bold leading-none select-none transition-transform duration-300 group-hover/msg:translate-x-1 group-hover/msg:-translate-y-1"
                  aria-label="Go to Contact Page"
                >
                  ↗
                </Link>
              </div>

              {/* Action Buttons: Let's Talk CTA button + 6 Outlined Square Social Buttons */}
              <div className="flex items-center gap-3 pt-2 flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-black px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all active:scale-95 shadow-xs shrink-0"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                  {socials.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      title={social.name}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: -4,
                              scale: 1.1,
                              boxShadow: "0 0 16px rgba(226, 252, 7, 0.35)",
                            }
                      }
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl border border-white/20 bg-white/[0.04] hover:bg-white hover:text-black hover:border-white flex items-center justify-center text-white/90 transition-colors shadow-2xs shrink-0 cursor-pointer"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
