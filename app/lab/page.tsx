import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Terminal, Cpu, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { labExperiments } from "@/data/lab-experiments";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `Interactive Lab — ${siteConfig.name}`,
  description:
    "Experimental sandboxes, algorithmic visualizers, canvas micro-interactions, and cryptographic demonstrations by SK RAKIB.",
};

export default function LabPage() {
  const icons = [Terminal, Cpu, ShieldCheck];

  return (
    <div className="py-16 md:py-24">
      <Container size="default">
        {/* Header */}
        <div className="border-b border-hairline pb-12 mb-16 space-y-4 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            03 // Creative Coding & Algorithms
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-ink tracking-tight">
            Interactive Lab
          </h1>
          <p className="text-lg text-ink-muted font-light leading-relaxed">
            A dedicated playground for creative-coding micro-experiments, algorithmic
            state machines inspired by core Java DSA problem-solving, and defensive
            cryptographic demonstrations.
          </p>
        </div>

        {/* Experiment Grid */}
        <div className="space-y-8">
          {labExperiments.map((exp, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <article
                key={exp.id}
                className="p-8 bg-surface border border-hairline hover:border-hairline-strong transition-all space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded bg-canvas border border-hairline flex items-center justify-center text-ink">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl text-ink font-normal">
                        {exp.title}
                      </h2>
                      <span className="font-mono text-xs text-ink-muted">
                        {exp.tag}
                      </span>
                    </div>
                  </div>
                  <Badge variant="lime">{exp.status}</Badge>
                </div>

                <p className="text-sm text-ink-muted font-light leading-relaxed max-w-2xl">
                  {exp.description}
                </p>

                <div className="p-4 bg-canvas border border-hairline font-mono text-xs text-ink-muted flex items-center justify-between">
                  <span>Interactive demonstration sandbox</span>
                  <span className="text-ink">Full Canvas Sandbox in Phase 4</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Navigation */}
        <div className="pt-16 border-t border-hairline mt-16 flex items-center justify-between font-mono text-xs">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-ink hover:underline font-semibold"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-ink-muted hover:text-ink underline"
          >
            <span>Get in Touch</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}

