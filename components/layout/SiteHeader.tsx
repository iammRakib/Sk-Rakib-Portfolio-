"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNavigation } from "./MobileNavigation";
import { Container } from "./Container";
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
          {/* Brand: </> SK RAKIB */}
          <Link
            href="/"
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span className="font-mono font-black text-lg md:text-xl text-ink tracking-tight group-hover:text-cobalt transition-colors">
              &lt;/&gt;
            </span>
            <span className="font-sans font-black text-sm md:text-base tracking-wider uppercase text-ink">
              SK RAKIB
            </span>
          </Link>

          {/* Desktop Navigation with active dot */}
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
                    "relative py-1.5 transition-colors flex flex-col items-center",
                    isActive
                      ? "text-ink font-extrabold"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-ink" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: LET'S TALK ↗ + Lime Orb + Mobile Nav */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-ink text-canvas hover:bg-ink/85 rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all active:scale-[0.98] shadow-sm"
            >
              <span>LET&apos;S TALK</span>
              <span className="text-sm leading-none">↗</span>
            </Link>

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

