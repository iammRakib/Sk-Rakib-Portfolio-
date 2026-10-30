import { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { WorkList } from "@/components/work/WorkList";

export const metadata: Metadata = {
  title: `Selected Work — ${siteConfig.name}`,
  description:
    "Curated archive of full-stack engineering projects, enterprise SaaS modules, agentic systems, and design fidelity deliverables.",
};

export default function WorkPage() {
  return (
    <div className="py-16 md:py-24">
      <Container size="wide">
        {/* Page Header */}
        <div className="border-b border-hairline pb-12 mb-12 space-y-4 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Archive // All Projects
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-ink tracking-tight">
            Selected Work
          </h1>
          <p className="text-lg text-ink-muted font-light leading-relaxed">
            A comprehensive record of production SaaS vertical modules, independent
            full-stack products, active agentic initiatives, and frontend implementations.
          </p>
        </div>

        {/* Filterable Project List */}
        <WorkList projects={projects} />
      </Container>
    </div>
  );
}
