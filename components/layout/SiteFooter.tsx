import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "./Container";

export function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-hairline bg-surface/60 mt-24">
      <Container size="wide" className="py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-hairline pb-16">
          {/* Brand & Positioning Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lime border border-ink/40" />
              <span className="font-mono text-sm uppercase tracking-widest text-ink font-semibold">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-ink-muted max-w-sm font-light leading-relaxed">
              {siteConfig.shortBio}
            </p>
            <div className="font-mono text-xs text-ink-faint">
              Location: {siteConfig.location}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-ink font-medium">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link
                  href="/"
                  className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  Home
                </Link>
              </li>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Verified Links Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-ink font-medium">
              Verified Links
            </div>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <span>{siteConfig.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-faint" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <span>GitHub (@iammRakib)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-faint" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <span>LinkedIn (skrakib007)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-faint" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-ink-faint">
          <div>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with Next.js & TypeScript</span>
            <span>·</span>
            <span>Editorial Aesthetics</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
