import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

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
        <div className="border-b border-hairline pb-12 mb-16 space-y-4 max-w-3xl">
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

        {/* Project Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="p-8 bg-surface border border-hairline flex flex-col justify-between hover:border-hairline-strong transition-all group"
            >
              <div className="space-y-6">
                {/* Meta Bar */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${project.number} //`}
                    </span>
                    <Badge
                      variant={
                        project.status === "In Progress"
                          ? "status-in-progress"
                          : "outline"
                      }
                    >
                      {project.status === "In Progress"
                        ? "In Progress"
                        : project.category}
                    </Badge>
                  </div>
                  <span className="font-mono text-xs text-ink-faint">
                    {project.timeline}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h2 className="font-display text-2xl sm:text-3xl text-ink font-normal group-hover:text-ink-muted transition-colors">
                    <Link href={`/work/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h2>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-ink-muted font-light leading-relaxed pt-2">
                    {project.summary}
                  </p>
                </div>

                {/* Highlights List */}
                <ul className="space-y-1.5 text-xs text-ink-muted font-light border-t border-hairline pt-4">
                  {project.highlights.slice(0, 3).map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-ink font-mono text-[10px] mt-0.5">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-canvas text-[11px] font-mono text-ink-muted border border-hairline"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-8 border-t border-hairline mt-8 flex items-center justify-between">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-4 text-xs font-mono">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                    >
                      <span>Repository</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {project.isPrivateRepo && (
                    <span className="text-ink-faint text-[11px]">
                      Private Codebase
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
