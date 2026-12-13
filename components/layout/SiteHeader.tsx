"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { MobileNavigation } from "./MobileNavigation";
import { Container } from "./Container";
import { HoverRevealCard } from "@/components/ui/HoverRevealCard";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "HOME", href: "/", ariaLabel: "Home" },
  { label: "WORK", href: "/work", ariaLabel: "Selected Work" },
  { label: "EXPERIENCE", href: "/experience", ariaLabel: "Experience" },
  { label: "ABOUT", href: "/about", ariaLabel: "About" },
  { label: "CONTACT", href: "/contact", ariaLabel: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F5F2EB]/95 backdrop-blur-md border-b border-hairline transition-all">
      <Container size="wide">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* =============================================================== */}
          {/* Brand: </> SK RAKIB with Connected Two-Slide Hover Card         */}
          {/* =============================================================== */}
          <HoverRevealCard
            align="left"
            width="w-72 sm:w-80"
            accentColor="#173BE6"
            primaryContent={
              <Link
                href="/"
                className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-md py-1"
                aria-label="SK RAKIB Portfolio Home"
              >
                <span className="font-mono font-black text-lg md:text-xl text-ink tracking-tight group-hover:text-cobalt transition-colors">
                  &lt;/&gt;
                </span>
                <span className="font-sans font-black text-sm md:text-base tracking-wider uppercase text-ink hover-underline-rtl">
                  SK RAKIB
                </span>
              </Link>
            }
            secondaryContent={
              <div className="space-y-2 select-none">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Profile // Engineer
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#27C93F] animate-pulse" />
                </div>
                <div>
                  <div className="font-sans font-extrabold text-sm text-ink tracking-tight">
                    {siteConfig.role}
                  </div>
                  <p className="font-sans text-xs text-ink-muted leading-relaxed mt-0.5">
                    {siteConfig.shortBio}
                  </p>
                </div>
                <div className="pt-2 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-ink-muted">
                  <span>{siteConfig.location}</span>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 font-bold text-ink hover:text-cobalt transition-colors hover-underline-rtl"
                  >
                    <span>About Me</span>
                    <span className="text-xs">↗</span>
                  </Link>
                </div>
              </div>
            }
          />

          {/* =============================================================== */}
          {/* Desktop Navigation with Animated Right-to-Left Underline       */}
          {/* =============================================================== */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-9 font-mono text-xs font-bold tracking-widest uppercase"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("#")[0]);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.ariaLabel}
                  className={cn(
                    "relative py-1.5 transition-colors flex flex-col items-center group",
                    isActive
                      ? "text-ink font-extrabold"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  <span className="hover-underline-rtl">{item.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-ink" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* =============================================================== */}
          {/* Right Actions: LET'S TALK Two-Slide Card + Lime Accent + Mobile */}
          {/* =============================================================== */}
          <div className="flex items-center gap-3">
            <HoverRevealCard
              align="right"
              width="w-72 sm:w-80"
              accentColor="#CEFF1A"
              className="hidden sm:inline-block"
              primaryContent={
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-ink text-canvas hover:bg-ink/85 rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all active:scale-[0.98] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span>LET&apos;S TALK</span>
                  <span className="text-sm leading-none">↗</span>
                </Link>
              }
              secondaryContent={
                <div className="space-y-2.5 select-none text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                      Direct Dispatch // Contact
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#CEFF1A]/30 text-ink">
                      ● Available
                    </span>
                  </div>
                  <div>
                    <div className="font-sans font-bold text-xs sm:text-sm text-ink">
                      Let&apos;s build something together.
                    </div>
                    <p className="font-sans text-[11px] sm:text-xs text-ink-muted leading-relaxed mt-0.5">
                      Open for high-impact engineering roles, full-stack builds, and agentic workflows.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-hairline space-y-2">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-2 text-xs font-mono text-ink/80 hover:text-ink transition-colors hover-underline-rtl"
                    >
                      <Mail className="w-3.5 h-3.5 text-cobalt shrink-0" />
                      <span className="truncate">{siteConfig.email}</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-between w-full px-3 py-1.5 bg-ink text-canvas hover:bg-ink/90 rounded-lg font-mono text-[11px] font-bold uppercase tracking-wider transition-all"
                    >
                      <span>Open Dispatch Terminal</span>
                      <span>↗</span>
                    </Link>
                  </div>
                </div>
              }
            />

            {/* Circular Lime Graphic Accent */}
            <div
              className="hidden sm:flex w-7 h-7 rounded-full bg-[#CEFF1A] border border-ink/20 items-center justify-center shadow-xs"
              title="Available for Opportunities"
              aria-label="Availability Status"
            >
              <div className="w-2 h-2 rounded-full bg-ink animate-pulse" />
            </div>

            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}
