"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Interactive3DCube } from "@/components/home/Interactive3DCube";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mouse parallax motion tracking matching ContactHero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const parallaxX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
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

  const handleSmoothExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("featured-projects");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative pt-6 pb-12 md:pt-10 md:pb-16 overflow-hidden bg-canvas border-b border-hairline bg-paper"
    >
      {/* Decorative vertical category labels on far right margin (Desktop) */}
      <div className="hidden xl:flex absolute right-6 top-32 flex-col items-end gap-2 font-mono text-[9px] uppercase tracking-widest text-ink-muted select-none pointer-events-none opacity-80 z-20">
        <span>WEB APPS</span>
        <span>SAAS</span>
        <span>AUTOMATIONS</span>
        <span>UI / UX</span>
        <span>SYSTEM DESIGN</span>
        <div className="w-px h-12 bg-ink/20 mt-1" />
      </div>

      <Container size="wide">
        {/* Main Hero Grid: Left Typography + Right Dimensional Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[620px] md:min-h-[700px] lg:min-h-[740px] relative">
          
          {/* ======================================================== */}
          {/* LEFT HERO COLUMN                                         */}
          {/* ======================================================== */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 z-20 flex flex-col justify-center space-y-6 pt-4 lg:pt-0"
          >
            
            {/* 1. Outlined Role Pill Badge */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="w-fit"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ink/25 bg-canvas shadow-2xs font-mono text-xs uppercase tracking-wider text-ink font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xs">
                <span className="w-2 h-2 rounded-full bg-cobalt animate-pulse" />
                <span>FULL STACK DEVELOPER</span>
              </div>
            </motion.div>

            {/* 2. Headline: BUILDING / IDEAS INTO / REAL PRODUCTS. */}
            <h1 className="font-sans font-bold sm:font-extrabold tracking-[-0.03em] text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem] xl:text-[5.3rem] leading-[0.96] text-ink select-none uppercase">
              <span className="sr-only">Engineering resilient full-stack systems</span>
              <div className="relative inline-block">
                BUILDING
                {/* 3 Blue radiating sketch lines */}
                <svg
                  className="absolute -top-3 sm:-top-4 -right-6 sm:-right-8 w-6 h-6 sm:w-8 sm:h-8 text-cobalt pointer-events-none"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M6 26L2 30" />
                  <path d="M16 16L24 6" />
                  <path d="M22 22L30 20" />
                </svg>
              </div>
              <br />
              <span className="font-serif italic font-light sm:font-normal text-cobalt tracking-normal pr-1.5 inline-block -rotate-1">
                IDEAS
              </span>{" "}
              <span>INTO</span>
              <br />
              <span>REAL</span>{" "}
              <span className="relative inline-block bg-lime text-ink font-serif italic font-normal px-2.5 sm:px-3 py-0.5 ml-1.5 -rotate-1 shadow-xs border border-ink/10">
                PRODUCTS.
              </span>
            </h1>

            {/* 3. Subtitle / Bio Paragraph */}
            <p className="font-sans text-sm sm:text-base text-ink-muted max-w-lg leading-relaxed pt-1">
              Full Stack Developer specializing in MERN stack, building scalable web applications with clean code, modern UI and real world impact.
            </p>

            {/* 4. Action CTAs: VIEW MY WORK ↗ + DOWNLOAD RESUME ↓ */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-ink text-canvas hover:bg-ink/90 rounded-md font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-sm hover:shadow-md group"
                >
                  <span className="hover-underline-rtl">VIEW MY WORK</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-canvas/80 hover:bg-surface border border-ink/40 text-ink rounded-md font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-xs hover:shadow-md group"
              >
                <span className="hover-underline-rtl">DOWNLOAD RESUME</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </motion.a>
            </div>

            {/* 5. Statistics Strip with Left Curly Bracket */}
            <div className="pt-6 border-t border-hairline flex items-center gap-3 sm:gap-4 w-full">
              {/* Decorative curly bracket */}
              <span className="font-serif text-3xl sm:text-4xl text-ink font-light select-none opacity-80 shrink-0">
                &#123;
              </span>

              <div className="flex items-center gap-2 sm:gap-4 md:gap-6 flex-wrap sm:flex-nowrap w-full">
                {/* Stat 1 */}
                <div className="space-y-0.5 shrink-0 min-w-[85px] sm:min-w-[100px] transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                    10+
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] text-ink-muted uppercase tracking-wider leading-tight">
                    Projects
                    <br />
                    Completed
                  </div>
                </div>

                {/* Divider 1 */}
                <div className="w-px h-9 sm:h-10 bg-hairline-strong shrink-0" />

                {/* Stat 2 */}
                <div className="space-y-0.5 shrink-0 min-w-[85px] sm:min-w-[100px] transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                    3+
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] text-ink-muted uppercase tracking-wider leading-tight">
                    Years
                    <br />
                    Learning
                  </div>
                </div>

                {/* Divider 2 */}
                <div className="w-px h-9 sm:h-10 bg-hairline-strong shrink-0" />

                {/* Stat 3 */}
                <div className="space-y-0.5 shrink-0 min-w-[100px] sm:min-w-[120px] transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="font-sans font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                    100%
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] text-ink-muted uppercase tracking-wider leading-tight">
                    Commitment
                    <br />
                    to Growth
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* ======================================================== */}
          {/* RIGHT HERO COLUMN (THE DIMENSIONAL FLOATING COLLAGE)      */}
          {/* ======================================================== */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    perspective: 1100,
                    x: parallaxX,
                    y: parallaxY,
                    rotateX: parallaxRotateX,
                    rotateY: parallaxRotateY,
                  }
            }
            className="lg:col-span-6 relative h-[480px] sm:h-[550px] md:h-[620px] lg:h-[680px] flex items-center justify-center select-none"
          >
            
            {/* Layer A: Angled Lime Geometric Card with Brackets (Behind Blue Panel) */}
            <div
              className="absolute top-14 sm:top-20 left-10 sm:left-16 md:left-20 w-[140px] sm:w-[170px] md:w-[190px] h-[160px] sm:h-[190px] md:h-[210px] bg-lime rounded-2xl border border-ink/15 shadow-lg -rotate-12 flex items-center justify-center z-0 animate-float-delayed"
              style={{ animationDuration: "11s" }}
            >
              <span className="font-mono text-3xl sm:text-4xl text-ink font-bold opacity-80">
                &#123; &#125;
              </span>
            </div>

            {/* Layer B: Tilted Blue Sky & Cloud Card (Overlaps Lime Card) */}
            <div
              className="absolute top-2 sm:top-6 right-4 sm:right-10 md:right-14 w-[220px] sm:w-[260px] md:w-[290px] h-[300px] sm:h-[350px] md:h-[380px] rounded-2xl overflow-hidden shadow-xl border border-white/20 -rotate-6 z-1 animate-float-slow"
              style={{ animationDuration: "14s" }}
            >
              <Image
                src="/images/hero-sky-clouds.jpg"
                alt="Cobalt sky with cumulus clouds"
                fill
                sizes="(max-width: 768px) 260px, 290px"
                className="object-cover object-center"
              />
              {/* Overlay White Microcopy */}
              <div className="absolute top-4 left-4 font-mono text-[11px] text-white font-bold tracking-widest leading-tight drop-shadow-md">
                <div className="flex items-center justify-between gap-4">
                  <span>CODE</span>
                  <span className="text-sm font-light">+</span>
                </div>
                <div>DESIGN</div>
                <div>DEVELOP</div>
                <div>DEPLOY</div>
                <div>REPEAT</div>
              </div>
            </div>

            {/* Layer C: Technical Blueprint Graph Paper Card (lower right) */}
            <div className="absolute bottom-8 right-2 sm:right-6 w-[220px] sm:w-[280px] h-[160px] sm:h-[190px] bg-canvas-pure border border-hairline-strong rounded-xl p-4 shadow-sm z-0 opacity-85 hidden sm:block">
              <div className="w-full h-full flex flex-col justify-between font-mono text-[9px] text-ink-faint">
                <div className="flex justify-between">
                  <span>+</span>
                  <span>+</span>
                </div>
                <div className="flex justify-between">
                  <span>+</span>
                  <span>+</span>
                </div>
              </div>
            </div>

            {/* Layer D: Central MacBook on Rugged Basalt Rock Foundation */}
            <div className="relative w-[360px] sm:w-[450px] md:w-[520px] lg:w-[580px] aspect-[4/3] z-10 animate-float-main translate-y-3 lg:translate-y-6">
              <Image
                src="/images/hero-laptop-rock.png"
                alt="MacBook Pro running VS Code on a rugged basalt rock formation"
                fill
                priority
                sizes="(max-width: 768px) 450px, (max-width: 1024px) 520px, 580px"
                className="object-contain object-bottom drop-shadow-2xl"
              />

              {/* Orbiting Elliptical Line Graphic with Sparkle */}
              <div
                className="absolute inset-0 pointer-events-none border border-cobalt/40 rounded-full"
                style={{
                  transform: "rotateX(72deg) rotateY(15deg) scale(1.18)",
                }}
              >
                <span className="absolute -right-2 top-1/2 -translate-y-1/2 text-cobalt text-xs font-bold">
                  ✦
                </span>
              </div>
            </div>

            {/* Layer E: 3D Iridescent Crystal Cube (Left - Floating between text and laptop) */}
            <Interactive3DCube
              src="/images/hero-crystal.png"
              alt="3D Iridescent glass crystal prism"
              sizes="96px"
              className="absolute left-2 sm:left-6 md:left-8 bottom-28 sm:bottom-36 md:bottom-40 w-16 sm:w-20 md:w-24 aspect-square z-20 animate-float-cube drop-shadow-xl"
              initialRotation={{ x: 10, y: -15, z: 4 }}
              duration={6.8}
              label="Interactive 3D crystal prism - hover or tap to rotate"
            />

            {/* Layer E2: Small Decorative Iridescent Gem (Top-Right) */}
            <Interactive3DCube
              src="/images/hero-crystal.png"
              alt="Mini crystal prism"
              sizes="48px"
              className="hidden md:block absolute top-8 sm:top-12 right-12 sm:right-20 w-10 sm:w-12 aspect-square z-20 animate-float-delayed drop-shadow-md rotate-12"
              imageClassName="opacity-90"
              initialRotation={{ x: -8, y: 22, z: 12 }}
              duration={7.6}
              label="Interactive mini 3D crystal gem - hover or tap to rotate"
            />

            {/* Layer F: Floating Technology Stack Card (Bottom-Right) */}
            <div
              className="absolute bottom-2 sm:bottom-4 right-1 sm:right-4 md:right-6 bg-white rounded-xl p-3 sm:p-4 border border-ink/10 shadow-xl z-20 -rotate-1 hidden sm:block w-[240px] sm:w-[270px] md:w-[290px]"
            >
              <div className="grid grid-cols-3 gap-x-3 sm:gap-x-4 gap-y-3 font-mono text-[10px] text-ink">
                {/* 1. React */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#00D8FE]" viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <circle cx="0" cy="0" r="2.05" fill="#00D8FE"/>
                      <ellipse rx="11" ry="4.2"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </svg>
                  </div>
                  <span className="font-semibold text-[9px]">React</span>
                </div>

                {/* 2. Next.js */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                    N
                  </div>
                  <span className="font-semibold text-[9px]">Next.js</span>
                </div>

                {/* 3. Node.js */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-[#5FA04E]/10 flex items-center justify-center text-[#5FA04E]">
                    <svg className="w-5 h-5" viewBox="0 0 32 32" fill="currentColor">
                      <path d="M16 2l12 7v14l-12 7-12-7V9l12-7zm0 3.5L6.5 11v10L16 26.5l9.5-5.5V11L16 5.5z"/>
                    </svg>
                  </div>
                  <span className="font-semibold text-[9px]">Node.js</span>
                </div>

                {/* 4. Express.js */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center font-bold text-[10px]">
                    ex
                  </div>
                  <span className="font-semibold text-[9px]">Express.js</span>
                </div>

                {/* 5. MongoDB */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-[#00ED64]/10 flex items-center justify-center text-[#00ED64]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C12 2 7 9 7 14c0 3.31 2.24 6 5 6s5-2.69 5-6c0-5-5-12-5-12zm0 16.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 12 12 10.5V18.5z"/>
                    </svg>
                  </div>
                  <span className="font-semibold text-[9px]">MongoDB</span>
                </div>

                {/* 6. TypeScript */}
                <div className="flex flex-col items-center gap-1.5 p-1 rounded-md hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 rounded-md bg-[#3178C6] text-white flex items-center justify-center font-bold text-[11px] shadow-2xs">
                    TS
                  </div>
                  <span className="font-semibold text-[9px]">TypeScript</span>
                </div>
              </div>
            </div>

            {/* Layer G: Circular MERN Stack Stamp with Rotating Arrow */}
            <div className="absolute top-24 sm:top-32 right-0 sm:right-6 w-20 sm:w-24 h-20 sm:h-24 rounded-full border border-ink/30 bg-canvas-pure shadow-lg flex items-center justify-center z-20 group">
              {/* Rotating outer text label */}
              <svg className="w-full h-full animate-spin-slow select-none pointer-events-none" viewBox="0 0 100 100">
                <path
                  id="circlePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  fill="none"
                />
                <text className="font-mono text-[9px] uppercase tracking-[0.2em] fill-ink font-semibold">
                  <textPath href="#circlePath">
                    MERN STACK • BUILD • LEARN •
                  </textPath>
                </text>
              </svg>
              {/* Center diagonal arrow */}
              <div className="absolute inset-0 flex items-center justify-center font-sans font-bold text-lg text-ink">
                ↗
              </div>
            </div>

            {/* Layer H: Handwritten Annotation & Arrow */}
            <div className="hidden sm:block absolute top-6 right-24 sm:right-36 font-serif italic text-xs text-ink -rotate-6 z-20 select-none">
              <span>Same Curiosity,</span>
              <br />
              <span className="pl-2 font-bold">Bigger Builds.</span>
              <svg className="w-8 h-8 text-ink/70 -rotate-45 ml-4 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12h16m0 0l-6-6m6 6l-6 6" />
              </svg>
            </div>

            {/* Layer I: Blue Acrylic Paint Splash Accent (Bottom-Right) */}
            <div className="absolute -bottom-6 -right-6 w-40 h-24 bg-gradient-to-tr from-cobalt via-[#173BE6] to-cobalt/80 rounded-full blur-[1px] -rotate-12 -z-10 opacity-80 pointer-events-none" />
          </motion.div>

        </div>

        {/* ======================================================== */}
        {/* BOTTOM HERO INFORMATION STRIP                             */}
        {/* ======================================================== */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 pt-6 border-t border-hairline flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-ink-muted"
        >
          
          {/* Left: Location & Availability Status */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="w-2.5 h-2.5 rounded-full bg-lime border border-ink/30 animate-pulse shrink-0" />
            <span className="font-bold text-ink uppercase tracking-wider">
              BASED IN INDIA (IST)
            </span>
            <span className="text-ink-faint">—</span>
            <span className="text-ink-muted font-sans text-xs tracking-normal">
              {siteConfig.location}
            </span>
            <span className="text-ink-faint hidden md:inline">—</span>
            <span className="uppercase tracking-wider hidden md:inline">OPEN TO OPPORTUNITIES</span>
          </div>

          {/* Center: Circular Down Arrow & Scroll Prompt */}
          <div className="flex items-center gap-2 text-ink">
            <motion.a
              href="#featured-projects"
              onClick={handleSmoothExplore}
              aria-label="Scroll to featured projects"
              whileHover={shouldReduceMotion ? undefined : { y: 2, scale: 1.08 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              className="w-8 h-8 rounded-full border border-ink/30 flex items-center justify-center hover:bg-ink hover:text-canvas transition-colors shadow-2xs group"
            >
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </motion.a>
            <span className="font-bold tracking-widest uppercase text-[11px]">
              SCROLL TO EXPLORE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-ink ml-0.5" />
          </div>

          {/* Right: Verified Social Icon Outlined Buttons */}
          <div className="flex items-center gap-2">
            <motion.a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, scale: 1.1, boxShadow: "0 0 14px rgba(206, 255, 26, 0.45)" }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-7 h-7 rounded border border-ink/30 flex items-center justify-center text-ink hover:bg-ink hover:text-canvas transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </motion.a>

            <motion.a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, scale: 1.1, boxShadow: "0 0 14px rgba(206, 255, 26, 0.45)" }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-7 h-7 rounded border border-ink/30 flex items-center justify-center text-ink hover:bg-ink hover:text-canvas transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3m1.39 9.74v-8.37H5.07v8.37h2.78z" />
              </svg>
            </motion.a>

            <motion.a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X Profile"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, scale: 1.1, boxShadow: "0 0 14px rgba(206, 255, 26, 0.45)" }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-7 h-7 rounded border border-ink/30 flex items-center justify-center text-ink hover:bg-ink hover:text-canvas transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </motion.a>

            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, scale: 1.1, boxShadow: "0 0 14px rgba(206, 255, 26, 0.45)" }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-7 h-7 rounded border border-ink/30 flex items-center justify-center text-ink hover:bg-ink hover:text-canvas transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </motion.a>
          </div>

        </motion.div>
      </Container>
    </section>
  );
}
