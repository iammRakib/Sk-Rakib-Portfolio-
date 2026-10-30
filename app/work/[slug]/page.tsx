import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Clock, Layers } from "lucide-react";
import { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found — ${siteConfig.name}`,
    };
  }

  return {
    title: `${project.title} — ${siteConfig.name}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24">
      <Container size="default">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <div className="border-b border-hairline pb-12 mb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-ink-faint">
              {`${project.number} //`}
            </span>
            <Badge
              variant={
                project.status === "In Progress"
                  ? "status-in-progress"
                  : "default"
              }
            >
              {project.status === "In Progress"
                ? "In Progress"
                : project.category}
            </Badge>
            <span className="font-mono text-xs text-ink-muted">
              {project.timeline}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight">
              {project.title}
            </h1>
            <p className="font-mono text-sm uppercase tracking-wider text-ink-muted">
              {project.tagline}
            </p>
          </div>

          {/* Quick Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-hairline font-mono text-xs">
            <div>
              <div className="text-ink-faint">ROLE</div>
              <div className="mt-1 text-ink font-medium">{project.role}</div>
            </div>
            <div>
              <div className="text-ink-faint">CONTEXT / CLIENT</div>
              <div className="mt-1 text-ink font-medium">
                {project.clientOrContext}
              </div>
            </div>
            <div>
              <div className="text-ink-faint">LINKS & ACCESS</div>
              <div className="mt-1 flex items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline inline-flex items-center gap-1"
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
                    className="text-ink underline inline-flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.isPrivateRepo && (
                  <span className="text-ink-muted">Private Codebase</span>
                )}
                {!project.liveUrl && !project.repoUrl && !project.isPrivateRepo && (
                  <span className="text-ink-muted">Internal Client Scope</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-16">
          {/* Executive Overview */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Overview
            </h2>
            <p className="text-lg text-ink font-light leading-relaxed">
              {project.summary}
            </p>

            {/* Individual vs Team Attribution */}
            {project.teamContext && (
              <div className="p-5 bg-surface border border-hairline mt-6 space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-ink font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-ink" />
                  <span>Contribution Attribution & Scope</span>
                </div>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  {project.teamContext}
                </p>
              </div>
            )}
          </section>

          {/* Key Implemented Capabilities & Highlights */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Key Technical Deliverables
            </h2>
            <ul className="space-y-3 text-sm text-ink-muted font-light">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="p-4 bg-surface/50 border border-hairline flex items-start gap-3"
                >
                  <span className="font-mono text-xs text-ink font-semibold mt-0.5">
                    {`0${idx + 1}.`}
                  </span>
                  <span className="leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Status Breakdown (Crucial for CareerOS) */}
          {project.statusBreakdown && (
            <section className="space-y-6 p-6 md:p-8 bg-surface border border-hairline">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                  Implementation Status & Verification Matrix
                </h2>
                <p className="text-xs text-ink-muted mt-1 font-light">
                  Strictly separating completed and verified engineering from in-progress or mocked functionality.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-hairline">
                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold text-ink flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lime border border-ink" />
                    <span>VERIFIED IMPLEMENTED</span>
                  </div>
                  <ul className="space-y-2 text-xs text-ink-muted font-mono">
                    {project.statusBreakdown.implemented.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-ink font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold text-ink flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-ink-faint" />
                    <span>IN PROGRESS / MOCKED</span>
                  </div>
                  <ul className="space-y-2 text-xs text-ink-muted font-mono">
                    {project.statusBreakdown.inProgressOrMocked.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-ink-faint">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Architecture Breakdown if available */}
          {project.architecture && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-ink" />
                <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  System Architecture
                </h2>
              </div>
              <p className="text-sm text-ink-muted font-light leading-relaxed">
                {project.architecture.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {project.architecture.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="p-4 bg-surface border border-hairline space-y-2 font-mono text-xs"
                  >
                    <div className="text-ink font-semibold">{layer.name}</div>
                    <div className="text-ink-muted font-normal leading-relaxed text-[11px]">
                      {layer.details}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technical Challenges if available */}
          {project.challenges && project.challenges.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Architectural Challenges & Solutions
              </h2>
              <div className="space-y-4">
                {project.challenges.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-surface border border-hairline space-y-2"
                  >
                    <h3 className="font-display text-lg text-ink font-normal">
                      {c.title}
                    </h3>
                    <p className="text-sm text-ink-muted font-light leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technologies Used */}
          <section className="space-y-3 pt-6 border-t border-hairline">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Technologies & Tooling
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-surface text-xs font-mono text-ink border border-hairline"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Next Steps / Back to Work */}
          <div className="pt-12 border-t border-hairline flex items-center justify-between font-mono text-xs">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-ink hover:underline font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-ink-muted hover:text-ink underline"
            >
              <span>Discuss this project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
