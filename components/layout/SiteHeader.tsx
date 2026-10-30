"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { MobileNavigation } from "./MobileNavigation";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/90 backdrop-blur-md border-b border-hairline transition-all">
      <Container size="wide">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Brand Wordmark & Indicator */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span className="w-2 h-2 rounded-full bg-lime border border-ink/40 group-hover:scale-125 transition-transform" />
            <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-ink font-semibold">
              {siteConfig.name}
            </span>
            <span className="hidden lg:inline text-ink-faint font-mono text-xs">
              / Full-Stack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest"
          >
            <Link
              href="/"
              className={cn(
                "relative py-2 text-ink-muted hover:text-ink transition-colors",
                pathname === "/" && "text-ink font-semibold"
              )}
            >
              Home
              {pathname === "/" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink" />
              )}
            </Link>

            {siteConfig.navigation.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-ink-muted hover:text-ink transition-colors",
                    isActive && "text-ink font-semibold"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Direct CTA & Mobile Navigation */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-surface hover:bg-surface-hover border border-hairline hover:border-hairline-strong font-mono text-xs tracking-wider uppercase text-ink transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Get in Touch</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-lime" />
            </Link>

            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}

