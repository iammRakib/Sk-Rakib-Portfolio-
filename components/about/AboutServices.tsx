"use client";

import { ReactNode, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  stack: string;
  cardClassName: string;
  dividerClassName: string;
  mutedTextClassName: string;
  imageSrc: string;
  imageAlt: string;
  icon: ReactNode;
}

const CARD_FLOAT_PROFILES = [
  { duration: 5.4, delay: 0.0, y: [-3, 4, -3] },
  { duration: 6.2, delay: 0.7, y: [-4, 3, -4] },
  { duration: 5.8, delay: 1.3, y: [-3, 5, -3] },
];

const SERVICES: ServiceItem[] = [
  {
    id: "01",
    title: "01. FULL STACK WEB DEVELOPMENT",
    description:
      "Building responsive, scalable web applications with modern technologies.",
    stack: "React • Next.js • Node.js • Express • MongoDB",
    cardClassName: "bg-lime text-ink",
    dividerClassName: "bg-ink/20",
    mutedTextClassName: "text-ink/85",
    imageSrc: "/images/service-fullstack-laptop.jpg",
    imageAlt: "Laptop displaying full-stack application code on desk",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 40"
        className="w-12 h-10 text-current"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="8" y="5" width="32" height="21" rx="2.5" />
        <path d="M4 31h40l-2.5-5H6.5L4 31z" />
        <path d="M18.5 12.5L15 15.5l3.5 3" />
        <path d="M29.5 12.5L33 15.5l-3.5 3" />
        <path d="M25.5 11.5l-3 8" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "02. BACKEND & API DEVELOPMENT",
    description:
      "Creating secure APIs, managing databases, and building robust server-side logic.",
    stack: "REST APIs • JWT • MongoDB • Server Architecture",
    cardClassName: "bg-cobalt text-white",
    dividerClassName: "bg-white/25",
    mutedTextClassName: "text-white/85",
    imageSrc: "/images/service-backend-servers.jpg",
    imageAlt: "Dark data center corridor with server racks",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="w-11 h-11 text-current"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="22" cy="10" rx="13" ry="4.5" />
        <path d="M9 10v8c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5v-8" />
        <path d="M9 18v8c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5v-8" />
        <path d="M9 26v8c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5v-8" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "03. SaaS & BUSINESS APPLICATIONS",
    description:
      "Developing custom business solutions, dashboards and automations to solve real-world problems.",
    stack: "Admin Dashboards • SaaS • Automation • Integrations",
    cardClassName: "bg-surface text-ink",
    dividerClassName: "bg-ink/20",
    mutedTextClassName: "text-ink-muted",
    imageSrc: "/images/service-saas-cloud.jpg",
    imageAlt: "Glowing blue cloud network infrastructure visualization",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 42"
        className="w-12 h-11 text-current"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 31H12a7.5 7.5 0 0 1-.8-14.95A9.5 9.5 0 0 1 29.8 13.5a7.5 7.5 0 0 1 6.7 14.95H33.5" />
        <path d="M24 36V20" />
        <path d="M18.5 25.5L24 20l5.5 5.5" />
      </svg>
    ),
  },
];

function AnimatedServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const floatParams = CARD_FLOAT_PROFILES[index % CARD_FLOAT_PROFILES.length];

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
    <motion.div
      ref={cardRef}
      style={
        shouldReduceMotion
          ? undefined
          : { opacity: scrollOpacity, scale: scrollScale }
      }
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.7,
          delay: index * 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: floatParams.y }}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: floatParams.duration,
                  delay: floatParams.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -6,
                  scale: 1.012,
                  transition: { duration: 0.3, ease: "easeOut" },
                }
          }
        >
          <article
            data-mascot-surface
            className={`group/card ${service.cardClassName} rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-6 shadow-lg transition-shadow duration-300 hover:shadow-2xl`}
          >
            {/* Left Line-Art Icon + Vertical Divider */}
            <div className="flex items-center gap-5 md:gap-6 shrink-0">
              <div className="w-16 sm:w-20 flex items-center justify-center transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-translate-y-0.5">
                {service.icon}
              </div>
              <div
                aria-hidden="true"
                className={`hidden md:block w-px h-24 ${service.dividerClassName}`}
              />
            </div>

            {/* Middle: Title, Description & Dot-Separated Stack */}
            <div className="flex-1 min-w-0 space-y-2">
              <h3 className="font-sans font-extrabold uppercase text-base sm:text-lg md:text-[19px] tracking-tight">
                <span className="hover-underline-rtl">{service.title}</span>
              </h3>
              <p
                className={`font-sans-premium text-xs sm:text-[13.5px] leading-relaxed max-w-md ${service.mutedTextClassName}`}
              >
                {service.description}
              </p>
              <p className="font-sans font-bold text-[11px] sm:text-xs tracking-tight pt-1">
                {service.stack}
              </p>
            </div>

            {/* Right Rounded Photo Thumbnail with Hover Zoom */}
            <div className="relative w-full md:w-60 lg:w-64 aspect-[16/10] rounded-2xl overflow-hidden shrink-0 bg-ink shadow-sm">
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 256px"
                className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.04]"
              />
            </div>
          </article>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function AboutServices() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="w-full bg-ink text-canvas pt-10 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Giant Edge-to-Edge Uppercase SERVICES Header */}
        <motion.h2
          id="services-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-black uppercase text-canvas tracking-[-0.03em] leading-[0.8] text-center select-none w-full text-[clamp(3.8rem,18.2vw,12rem)]"
        >
          SERVICES
        </motion.h2>

        {/* 3 Stacked Service Cards with Ambient Float, Scroll Depth & Hover Lift */}
        <div className="space-y-4 sm:space-y-5 -mt-2 sm:-mt-5 relative z-10">
          {SERVICES.map((service, index) => (
            <AnimatedServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
