"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/site-config";

const CARD_FLOAT_PROFILES = [
  { duration: 5.4, delay: 0.0, y: [-4, 5, -4] },
  { duration: 6.2, delay: 0.8, y: [-5, 4, -5] },
  { duration: 5.8, delay: 1.5, y: [-4, 6, -4] },
];

export function ContactOpportunities() {
  const shouldReduceMotion = useReducedMotion();

  const cards = [
    {
      id: "project-collaboration",
      title: "Project\nCollaboration",
      legacyLabel: "Client Project / SaaS Development",
      subject: "Client Project Inquiry — SK RAKIB",
      body: "Hi SK RAKIB,\n\nWe would like to collaborate with you on an upcoming software project.\n\nProject Scope:\nTimeline:\nKey Deliverables:",
      bgColor: "bg-[#DCEBFD]",
      image: "/images/contact-card-computer-hires.png",
      alt: "Retro computer monitor 3D illustration",
      imageWidth: 160,
      imageHeight: 140,
    },
    {
      id: "full-time-opportunities",
      title: "Full-time\nOpportunities",
      legacyLabel: "Full-Stack Software Engineering Role",
      subject: "Full-Stack Role Inquiry — SK RAKIB",
      body: "Hi SK RAKIB,\n\nWe are interested in discussing a full-stack engineering role with you.\n\nCompany / Team:\nRole Scope:\nTechnology Stack:",
      bgColor: "bg-gradient-to-b from-[#EAFA9E] to-[#D5F858]",
      image: "/images/contact-card-folder-hires.png",
      alt: "Metallic chrome folder 3D illustration",
      imageWidth: 160,
      imageHeight: 140,
    },
    {
      id: "freelance-projects",
      title: "Freelance\nProjects",
      legacyLabel: "Technical Architecture & Collaboration",
      subject: "Freelance Project & Architecture — SK RAKIB",
      body: "Hi SK RAKIB,\n\nI would like to consult on technical architecture or open-source development.\n\nTopic:",
      bgColor: "bg-[#D7E9FE]",
      image: "/images/contact-card-star-hires.png",
      alt: "Metallic 3D starburst illustration",
      imageWidth: 150,
      imageHeight: 140,
    },
  ];

  return (
    <section
      className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 lg:px-18 pt-6 sm:pt-10"
      aria-label="Contact Opportunities"
    >
      <h2 className="sr-only">Pre-Formatted Inquiries & Opportunity Channels</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
        {cards.map((card, idx) => {
          const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
            card.subject
          )}&body=${encodeURIComponent(card.body)}`;
          const floatParams = CARD_FLOAT_PROFILES[idx % CARD_FLOAT_PROFILES.length];

          return (
            <motion.div
              key={card.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full"
            >
              {/* Floating Wrapper */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: floatParams.y,
                      }
                }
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
                        scale: 1.015,
                        transition: { duration: 0.3, ease: "easeOut" },
                      }
                }
                className="w-full h-full"
              >
                <a
                  href={mailto}
                  className={`group relative ${card.bgColor} rounded-[28px] sm:rounded-[36px] p-7 sm:p-8 md:p-9 flex flex-col justify-between min-h-[290px] sm:min-h-[330px] border border-black/5 shadow-xs transition-shadow duration-300 hover:shadow-xl hover:shadow-black/10 cursor-pointer block h-full`}
                >
                  {/* Top: High-Resolution 3D Illustration with Independent Float & Tilt */}
                  <div className="w-full flex items-center justify-center pt-2 pb-6 min-h-[140px]">
                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: [-3, 3, -3],
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              duration: 4.2,
                              delay: idx * 0.3,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                      className="relative w-36 sm:w-40 md:w-44 h-32 flex items-center justify-center select-none pointer-events-none transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
                    >
                      <Image
                        src={card.image}
                        alt={card.alt}
                        width={card.imageWidth}
                        height={card.imageHeight}
                        className="object-contain max-h-32 drop-shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                      />
                    </motion.div>
                  </div>

                  {/* Bottom: Card Title and Outlined Circular Arrow */}
                  <div className="flex items-end justify-between gap-4 pt-2">
                    <div>
                      <h3 className="font-sans font-bold text-xl sm:text-2xl text-ink leading-tight whitespace-pre-line tracking-tight">
                        {card.title}
                      </h3>
                      {/* Semantic legacy tag for tests & accessibility */}
                      <span className="sr-only">{card.legacyLabel}</span>
                    </div>

                    {/* Circular Outlined Arrow Button */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-ink/40 flex items-center justify-center text-ink shrink-0 group-hover:bg-ink group-hover:text-canvas transition-colors duration-300">
                      <ArrowRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </a>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
