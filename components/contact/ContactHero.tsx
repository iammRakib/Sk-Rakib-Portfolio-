"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { User, Mail, MessageSquare, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site-config";

export function ContactHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "dispatched" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Mouse parallax motion tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const parallaxX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const parallaxRotateY = useTransform(springX, [-0.5, 0.5], [-3.5, 3.5]);
  const parallaxRotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);

  const handlePointerMove = (e: React.PointerEvent) => {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your project details or message.");
      return;
    }

    setStatus("submitting");

    // Standard client-side contact dispatch via mailto with pre-filled content
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi SK RAKIB,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    setStatus("dispatched");
  };

  return (
    <section className="relative w-full overflow-hidden" aria-label="Contact Hero">
      {/* Accessibility / E2E test anchor for phase4.spec.ts */}
      <h1 className="sr-only">Get in Touch — Contact SK RAKIB</h1>

      {/* Main Full-Width Dark Hero Container with Rounded Lower Corners */}
      <div
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full bg-[#08080A] text-white overflow-hidden rounded-b-[36px] sm:rounded-b-[50px] md:rounded-b-[64px] lg:rounded-b-[76px] shadow-2xl pt-6 sm:pt-10 pb-12 sm:pb-16"
      >
        {/* ================================================================= */}
        {/* Atmospheric Radial Gradient at Top: Off-white center fading into  */}
        {/* electric blue glow and dark hero body across full width           */}
        {/* ================================================================= */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-x-0 top-0 h-[280px] sm:h-[360px] md:h-[440px] pointer-events-none select-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 65% at 50% 0%, #FAF6F5 30%, rgba(30, 107, 255, 0.45) 65%, rgba(8, 8, 10, 0.95) 92%, #08080A 100%)",
          }}
        />

        {/* Side atmospheric electric blue glows with gentle breathing */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.55 }
              : {
                  opacity: [0.5, 0.65, 0.5],
                  scale: [1, 1.04, 1],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="absolute top-10 -left-20 w-[520px] h-[520px] rounded-full bg-[#1E6BFF]/55 blur-[105px] pointer-events-none"
        />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.55 }
              : {
                  opacity: [0.5, 0.68, 0.5],
                  scale: [1.02, 0.98, 1.02],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 9.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }
          }
          className="absolute top-0 -right-20 w-[550px] h-[550px] rounded-full bg-[#2563EB]/55 blur-[115px] pointer-events-none"
        />
        <div className="absolute bottom-6 left-10 w-[450px] h-[450px] rounded-full bg-[#0055D4]/40 blur-[100px] pointer-events-none" />

        {/* ================================================================= */}
        {/* Top Typography Layer: CONTACT + Overlapping Reach Out Today       */}
        {/* Spans across full viewport width                                  */}
        {/* ================================================================= */}
        <div className="relative z-10 w-full select-none pb-2 sm:pb-4 max-w-[1440px] mx-auto px-4 sm:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex items-center justify-center overflow-hidden"
          >
            <span
              className="font-sans font-black italic tracking-[-0.045em] text-[clamp(4.8rem,13.8vw,14.6rem)] leading-[0.82] text-[#0A0A0D] uppercase block transform -skew-x-3 select-none"
              style={{
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Impact', 'Arial Black', sans-serif",
                textRendering: "geometricPrecision",
              }}
            >
              CONTACT
            </span>
          </motion.div>

          {/* Hand-Drawn Script Accent: Reach Out Today */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88, y: -10, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -3.5 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute z-30 top-8 sm:top-14 md:top-20 lg:top-24 right-4 sm:right-10 md:right-16 lg:right-24 select-none pointer-events-none transform scale-95 sm:scale-100 md:scale-105"
          >
            <Image
              src="/images/contact-reach-out-today.png"
              alt="Reach Out Today"
              width={340}
              height={85}
              priority
              className="w-44 sm:w-64 md:w-80 lg:w-[380px] h-auto drop-shadow-[0_2px_12px_rgba(219,248,0,0.4)]"
            />
            <span className="sr-only">Reach Out Today</span>
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* Main Hero Grid: Left 3D Chrome Sculpture + Right Contact Form     */}
        {/* ================================================================= */}
        <div className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 lg:px-18 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mt-[-40px] sm:mt-[-70px] md:mt-[-100px] lg:mt-[-125px]">
            {/* --------------------------------------------------------------- */}
            {/* LEFT COLUMN: 3D Chrome Sculpture overlapping CONTACT & Slogan   */}
            {/* --------------------------------------------------------------- */}
            <div className="lg:col-span-6 relative flex flex-col justify-between min-h-[460px] sm:min-h-[540px] lg:min-h-[620px]">
              {/* Abstract 3D Polished Chrome Sculpture with Parallax & Float */}
              <div className="relative w-full flex items-center justify-center lg:justify-start">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.93, y: 25 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  style={
                    shouldReduceMotion
                      ? undefined
                      : {
                          x: parallaxX,
                          y: parallaxY,
                          rotateX: parallaxRotateX,
                          rotateY: parallaxRotateY,
                          transformPerspective: 1000,
                        }
                  }
                  className="relative w-[340px] sm:w-[420px] md:w-[480px] lg:w-[520px] aspect-[3/4] select-none -ml-4 sm:-ml-6 lg:-ml-8"
                >
                  {/* Continuous Gentle Floating Motion */}
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: [-7, 7, -7],
                            rotate: [-1.2, 1.2, -1.2],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 6.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            scale: 1.025,
                            filter: "brightness(1.1)",
                            transition: { duration: 0.4 },
                          }
                    }
                    className="relative w-full h-full cursor-pointer"
                  >
                    <Image
                      src="/images/contact-chrome-sculpture-exact.png"
                      alt="Abstract 3D Polished Chrome Fluid Sculpture"
                      fill
                      priority
                      sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 520px"
                      className="object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] filter brightness-105 pointer-events-none transition-[filter] duration-300"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Lower-Left Slogan: LET'S BUILD SOMETHING GREAT. */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-30 pt-2 pb-2 self-start space-y-2 select-none -mt-10 sm:-mt-14"
              >
                <div className="font-sans font-black text-xs sm:text-sm tracking-[0.16em] uppercase text-white leading-[1.3]">
                  <div>LET&apos;S</div>
                  <div>BUILD</div>
                  <div>SOMETHING</div>
                  <div>GREAT.</div>
                </div>
                <div className="w-10 h-[2px] bg-white rounded-full" />
              </motion.div>
            </div>

            {/* --------------------------------------------------------------- */}
            {/* RIGHT COLUMN: Supporting Copy & Modern Form                     */}
            {/* --------------------------------------------------------------- */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-5 pt-20 sm:pt-28 md:pt-38 lg:pt-44"
            >
              {/* Supporting Text with Northeast Elbow Arrow */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38 }}
                className="flex items-start justify-between gap-4 pb-1 group"
              >
                <p className="font-sans text-xs sm:text-sm md:text-[15px] text-white/90 leading-relaxed font-normal max-w-sm">
                  Have a project, idea, or opportunity in mind?
                  <br />
                  I&apos;d love to hear about it.
                </p>
                <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  <svg
                    className="w-6 h-6 stroke-[1.75]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M6 18L18 6M18 6H9M18 6V15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {/* Field 1: Name */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className={`relative flex items-center bg-white rounded-2xl sm:rounded-[18px] px-4 py-3 sm:py-3.5 shadow-sm transition-all duration-300 ${
                    focusedField === "name"
                      ? "ring-2 ring-[#E2FC07] shadow-[0_0_20px_rgba(226,252,7,0.22)]"
                      : "hover:shadow-md"
                  }`}
                >
                  <User
                    className={`w-4 h-4 shrink-0 mr-3 transition-all duration-300 ${
                      focusedField === "name" ? "text-[#1E6BFF] scale-110" : "text-neutral-500"
                    }`}
                  />
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Name"
                    className="w-full bg-transparent font-sans text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 font-medium outline-none border-none p-0"
                  />
                </motion.div>

                {/* Field 2: Email */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.55 }}
                  className={`relative flex items-center bg-white rounded-2xl sm:rounded-[18px] px-4 py-3 sm:py-3.5 shadow-sm transition-all duration-300 ${
                    focusedField === "email"
                      ? "ring-2 ring-[#E2FC07] shadow-[0_0_20px_rgba(226,252,7,0.22)]"
                      : "hover:shadow-md"
                  }`}
                >
                  <Mail
                    className={`w-4 h-4 shrink-0 mr-3 transition-all duration-300 ${
                      focusedField === "email" ? "text-[#1E6BFF] scale-110" : "text-neutral-500"
                    }`}
                  />
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Your Email"
                    className="w-full bg-transparent font-sans text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 font-medium outline-none border-none p-0"
                  />
                </motion.div>

                {/* Field 3: Message */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.65 }}
                  className={`relative flex items-start bg-white rounded-2xl sm:rounded-[18px] px-4 py-3 sm:py-3.5 shadow-sm transition-all duration-300 ${
                    focusedField === "message"
                      ? "ring-2 ring-[#E2FC07] shadow-[0_0_20px_rgba(226,252,7,0.22)]"
                      : "hover:shadow-md"
                  }`}
                >
                  <MessageSquare
                    className={`w-4 h-4 shrink-0 mr-3 mt-0.5 transition-all duration-300 ${
                      focusedField === "message" ? "text-[#1E6BFF] scale-110" : "text-neutral-500"
                    }`}
                  />
                  <label htmlFor="contact-message" className="sr-only">
                    Tell me about your project...
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Tell me about your project..."
                    className="w-full bg-transparent font-sans text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 font-medium outline-none border-none p-0 resize-y min-h-[95px] max-h-[220px]"
                  />
                </motion.div>

                {/* Validation and Status Feedback */}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-rose-400 font-mono text-xs pt-1 px-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
                {status === "dispatched" && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-[#E2FC07] font-mono text-xs pt-1 px-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Email client opened! You can dispatch your message directly.</span>
                  </motion.div>
                )}

                {/* Submit Button: Bright Electric Lime Pill with Premium Hover & Scale */}
                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.75 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: 1.02,
                          boxShadow: "0 0 28px rgba(226,252,7,0.45)",
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  className="group w-full mt-2 py-3.5 sm:py-4 px-6 rounded-full bg-[#E2FC07] hover:bg-[#D5F004] text-black font-sans font-extrabold text-sm sm:text-base tracking-tight flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.75] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
