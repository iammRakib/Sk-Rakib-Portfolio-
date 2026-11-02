"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Sync state during render when pathname changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Handle Escape key to close menu and lock body scroll
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      {/* Menu Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open mobile navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-dialog"
        className="inline-flex items-center justify-center p-2 text-ink hover:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        <Menu className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Backdrop & Drawer Dialog */}
      {isOpen && (
        <div
          id="mobile-nav-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-6"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
              {siteConfig.name}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close mobile navigation menu"
              className="inline-flex items-center justify-center p-2 text-ink hover:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col justify-center flex-1 py-10 space-y-6">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={cn(
                "font-display text-4xl text-ink transition-colors hover:text-ink-muted flex items-center justify-between group",
                pathname === "/" && "italic font-semibold"
              )}
            >
              <span>Home</span>
              <span className="font-mono text-xs tracking-widest opacity-40 group-hover:opacity-100">
                00
              </span>
            </Link>

            {siteConfig.navigation.map((item, idx) => {
              const isActive = pathname.startsWith(item.href);
              const ariaLabel = item.label === "WORK" ? "Selected Work" : item.label;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-label={ariaLabel}
                  className={cn(
                    "font-display text-4xl text-ink transition-colors hover:text-ink-muted flex items-center justify-between group",
                    isActive && "italic font-semibold"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs tracking-widest opacity-40 group-hover:opacity-100">
                    {`0${idx + 1}`}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Drawer Footer with Verified Links */}
          <div className="border-t border-hairline pt-6 space-y-4 font-mono text-xs text-ink-muted">
            <div className="flex items-center justify-between">
              <span>Location</span>
              <span className="text-ink">{siteConfig.location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Direct Inquiries</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink underline hover:text-ink-muted"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="flex items-center gap-6 pt-2">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
