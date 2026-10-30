import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <section className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-hairline">
      <Container size="wide">
        <div className="max-w-4xl space-y-8">
          {/* Status & Location Pill */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-surface border border-hairline text-xs font-mono uppercase tracking-wider text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-lime border border-ink/40" />
            <span>Full-Stack Engineering</span>
            <span className="text-ink-faint">/</span>
            <span>{siteConfig.location}</span>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-ink leading-[1.05]">
            Engineering resilient full-stack systems with <span className="italic">editorial precision</span>.
          </h1>

          {/* Factual Editorial Introduction */}
          <p className="text-lg md:text-xl text-ink-muted font-light leading-relaxed max-w-2xl">
            I am <strong className="font-medium text-ink">{siteConfig.name}</strong>, a Full-Stack Developer
            building enterprise SaaS modules, agentic candidate copilot systems, and high-fidelity product interfaces.
            Rooted in strict type safety, defensive data isolation, and verified automated testing.
          </p>

          {/* Actions & Verified Inquiries */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button href="/work" variant="primary">
              <span>Explore Selected Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
            <Button href="/contact" variant="secondary">
              <span>Get in Touch</span>
            </Button>
            <Button
              href={siteConfig.socials.github}
              external
              variant="ghost"
              className="hidden sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

