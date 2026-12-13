"use client";

import { Mail, Calendar, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site-config";
import { CopyEmailButton } from "./CopyEmailButton";
import { LocalTime } from "./LocalTime";

export function ContactMethods() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 lg:px-18 pt-6 sm:pt-10 pb-4"
      aria-label="Alternative Contact Methods"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left: Decorative Geometric Icon & Text */}
        <div className="lg:col-span-3 flex items-center gap-3 group">
          {/* Two Staggered Black Squares Glyph */}
          <div className="relative w-4 h-4 shrink-0 transition-transform duration-300 group-hover:rotate-12">
            <div className="absolute top-0 right-0 w-2 h-2 bg-ink rounded-[1px]" />
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-ink rounded-[1px]" />
          </div>
          <span className="font-sans font-black text-xs uppercase tracking-wider text-ink leading-tight">
            OTHER WAYS TO
            <br />
            CONNECT
          </span>
        </div>

        {/* Right: Bordered Horizontal Card with 3 Columns */}
        <div className="lg:col-span-9 bg-white/70 backdrop-blur-xs border border-ink/15 rounded-2xl p-5 sm:p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-ink/10">
            {/* Column 1: Email Me */}
            <div className="group/method flex items-start gap-3.5 md:px-5 first:pl-0 rounded-xl p-2 md:p-3 -m-2 md:-m-3 hover:bg-white/90 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink shrink-0 mt-0.5 transition-all duration-300 group-hover/method:scale-110 group-hover/method:border-ink/40 group-hover/method:text-[#1E6BFF] shadow-2xs">
                <Mail className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="font-sans font-bold text-sm text-ink leading-tight">
                  Email Me
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-sans text-xs text-ink-muted hover:text-ink hover:underline break-all transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                  <CopyEmailButton email={siteConfig.email} compact />
                </div>
              </div>
            </div>

            {/* Column 2: Book a Call */}
            <div className="group/method flex items-start gap-3.5 md:px-5 rounded-xl p-2 md:p-3 -m-2 md:-m-3 hover:bg-white/90 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink shrink-0 mt-0.5 transition-all duration-300 group-hover/method:scale-110 group-hover/method:border-ink/40 group-hover/method:text-[#1E6BFF] shadow-2xs">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="font-sans font-bold text-sm text-ink leading-tight">
                  Book a Call
                </div>
                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                    "Schedule a quick chat — SK RAKIB"
                  )}&body=${encodeURIComponent(
                    "Hi SK RAKIB,\n\nI would like to schedule a quick chat with you regarding:\n\nPreferred Date/Time:"
                  )}`}
                  className="font-sans text-xs text-ink-muted hover:text-ink block hover:underline transition-colors"
                >
                  Schedule a quick chat
                </a>
              </div>
            </div>

            {/* Column 3: Location */}
            <div className="group/method flex items-start gap-3.5 md:px-5 last:pr-0 rounded-xl p-2 md:p-3 -m-2 md:-m-3 hover:bg-white/90 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-surface border border-hairline flex items-center justify-center text-ink shrink-0 mt-0.5 transition-all duration-300 group-hover/method:scale-110 group-hover/method:border-ink/40 group-hover/method:text-[#1E6BFF] shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="font-sans font-bold text-sm text-ink leading-tight">
                  Location
                </div>
                <div className="font-sans text-xs text-ink-muted flex items-center gap-1 flex-wrap">
                  <span>Kolkata, India</span>
                  <span className="text-ink-faint">·</span>
                  <LocalTime />
                  <span className="sr-only">Location: {siteConfig.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
