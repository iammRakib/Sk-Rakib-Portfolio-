"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site-config";

export function ContactCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 lg:px-18 pt-12 sm:pt-16 pb-16 sm:pb-24 overflow-hidden"
      aria-label="Professional Inquiries"
    >
      {/* Container with relative overflow for emerging electric blue wave */}
      <div className="relative">
        {/* Electric blue curved shape emerging from the lower-right edge */}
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

        {/* Black Rounded CTA Card */}
        <div className="relative z-10 rounded-[28px] sm:rounded-[36px] bg-[#0B0B0B] text-white p-8 sm:p-12 md:p-14 overflow-hidden border border-black/20 shadow-2xl group/cta">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Eyebrow + LET'S BUILD SOMETHING EXCEPTIONAL. + Lime Underline */}
            <div className="lg:col-span-6 space-y-4">
              <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                03 // PROFESSIONAL INQUIRIES
              </span>

              <h2 className="font-sans font-black italic tracking-tight text-4xl sm:text-6xl md:text-[4.2rem] lg:text-[4.6rem] leading-[0.92] text-white uppercase select-none">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                EXCEPTIONAL.
              </h2>

              {/* Lime Brushstroke Underline */}
              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left center" }}
                className="relative w-44 sm:w-56 md:w-64 h-5 sm:h-6 select-none pointer-events-none pt-1"
              >
                <Image
                  src="/images/contact-cta-underline.png"
                  alt=""
                  width={250}
                  height={24}
                  className="w-full h-auto object-contain"
                />
              </motion.div>
            </div>

            {/* Right: Description, Pill CTAs & Metadata Row */}
            <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-10 space-y-6">
              {/* Supporting Copy + Top-Right Lime Arrow */}
              <div className="flex items-start justify-between gap-4 group/msg">
                <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed font-normal max-w-md">
                  Open to conversations regarding high-impact full-stack roles,
                  enterprise web architectures, and client engineering
                  challenges.
                </p>
                <Link
                  href="/contact"
                  className="text-[#E2FC07] text-xl font-bold leading-none select-none transition-transform duration-300 group-hover/msg:translate-x-1 group-hover/msg:-translate-y-1 shrink-0"
                  aria-label="Go to Contact Page"
                >
                  ↗
                </Link>
              </div>

              {/* Action Pill Buttons */}
              <div className="space-y-3 pt-1">
                <div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white hover:text-black hover:border-white text-white px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white hover:text-black hover:border-white text-white px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white hover:text-black hover:border-white text-white px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Context Metadata Row */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-white/50">
                <span>Location: {siteConfig.location}</span>
                <span aria-hidden="true">•</span>
                <span>Direct inquiries receive prompt responses</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
