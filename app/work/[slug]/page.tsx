import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Layers,
  AlertTriangle,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import {
  CareerOSVisual,
  SpendWiseVisual,
  PolarMissionVisual,
  EdufyVisual,
  YachVisual,
} from "@/components/home/ProjectVisuals";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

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
    notFound();
  }

  return {
    title: `${project.title} — ${siteConfig.name}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="py-16 md:py-24">
      <Container size="default">
        {/* Navigation Breadcrumb */}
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
        <header className="border-b border-hairline pb-12 mb-12 space-y-6">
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
              <div className="text-ink-faint">MY ROLE</div>
              <div className="mt-1 text-ink font-medium">{project.role}</div>
            </div>
            <div>
              <div className="text-ink-faint">CLIENT / CONTEXT</div>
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
                    className="text-ink underline inline-flex items-center gap-1 hover:text-ink-muted"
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
                    className="text-ink underline inline-flex items-center gap-1 hover:text-ink-muted"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.isPrivateRepo && (
                  <span className="text-ink-muted inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>Private Repository</span>
                  </span>
                )}
                {!project.liveUrl && !project.repoUrl && !project.isPrivateRepo && (
                  <span className="text-ink-muted">Internal Client Scope</span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Featured Visual Hero Presentation */}
        <div className="mb-16">
          {project.slug === "careeros" && (
            <div className="border border-hairline overflow-hidden shadow-sm">
              <CareerOSVisual />
            </div>
          )}

          {project.slug === "spendwise" && (
            <div className="border border-hairline overflow-hidden shadow-sm">
              <SpendWiseVisual />
            </div>
          )}

          {project.slug === "polar-mission" && (
            <div className="border border-hairline overflow-hidden shadow-sm">
              <PolarMissionVisual />
            </div>
          )}

          {project.slug === "edufy-next" && (
            <div className="border border-hairline overflow-hidden shadow-sm">
              <EdufyVisual />
            </div>
          )}

          {project.slug === "yach" && (
            <div className="border border-hairline overflow-hidden shadow-sm">
              <YachVisual />
            </div>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <div className="space-y-8">
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={idx}
                  className="bg-surface border border-hairline overflow-hidden"
                >
                  <div className="relative w-full aspect-[16/10] bg-canvas">
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain object-top p-2"
                      priority={idx === 0}
                    />
                  </div>
                  <figcaption className="p-4 border-t border-hairline font-mono text-xs text-ink-muted bg-canvas">
                    <span className="text-ink font-semibold mr-2">{`Fig. ${idx + 1}`}</span>
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* Deep Dive Case Study Content */}
        <div className="space-y-16">
          {/* Executive Summary */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Executive Summary
            </h2>
            <p className="text-base sm:text-lg text-ink font-light leading-relaxed">
              {project.summary}
            </p>
          </section>

          {/* Problem & Purpose */}
          {project.problemAndContext && (
            <section className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Problem & Purpose
              </h2>
              <p className="text-base sm:text-lg text-ink-muted font-light leading-relaxed">
                {project.problemAndContext}
              </p>
            </section>
          )}

          {/* Individual Role vs Team Scope */}
          {project.teamContext && (
            <section className="p-6 bg-surface border border-hairline space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-ink font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-ink" />
                <span>Verified Contribution Boundaries</span>
              </div>
              <p className="text-sm text-ink-muted font-light leading-relaxed">
                {project.teamContext}
              </p>
            </section>
          )}

          {/* Key Deliverables */}
          {project.keyDeliverables && project.keyDeliverables.length > 0 && (
            <section className="space-y-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Technical Deliverables & Contributions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.keyDeliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-surface border border-hairline space-y-2"
                  >
                    <div className="font-mono text-xs font-semibold text-ink flex items-center gap-2">
                      <span className="text-ink-faint">{`// 0${idx + 1}`}</span>
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-ink-muted font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Status Breakdown (Mandatory for CareerOS v2) */}
          {project.statusBreakdown && (
            <section className="p-6 md:p-8 bg-surface border border-hairline space-y-6">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="status-in-progress">In Progress</Badge>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                    Architecture & Implementation Verification
                  </h2>
                </div>
                <p className="text-xs text-ink-muted mt-2 font-light">
                  Strictly delineating verified runtime implementation from mocked fallback adapters and future integrations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-hairline">
                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold text-ink flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-ink" />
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
                    <span>MOCKED OR IN PROGRESS</span>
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

          {/* System Architecture */}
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
                    className="p-5 bg-surface border border-hairline space-y-2 font-mono text-xs"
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

          {/* Engineering Challenges */}
          {project.challenges && project.challenges.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-ink" />
                <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Engineering Challenges Solved
                </h2>
              </div>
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

          {/* Roadmap (if applicable) */}
          {project.roadmap && project.roadmap.length > 0 && (
            <section className="space-y-4 p-6 bg-surface border border-hairline">
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Active Roadmap & Upcoming Milestones
              </h2>
              <ul className="space-y-2 text-xs font-mono text-ink-muted">
                {project.roadmap.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-ink font-semibold">{`0${idx + 1}.`}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Technologies & Tooling */}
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

          {/* Case Study Pagination */}
          <nav
            aria-label="Case Study Pagination"
            className="pt-12 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs"
          >
            {prevProject ? (
              <Link
                href={`/work/${prevProject.slug}`}
                className="p-4 bg-surface border border-hairline hover:border-hairline-strong transition-all space-y-1 group"
              >
                <div className="text-ink-faint flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                  <span>PREVIOUS PROJECT</span>
                </div>
                <div className="text-ink font-medium text-sm font-display">
                  {prevProject.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="p-4 bg-surface border border-hairline hover:border-hairline-strong transition-all space-y-1 text-left sm:text-right group"
              >
                <div className="text-ink-faint flex items-center justify-start sm:justify-end gap-1">
                  <span>NEXT PROJECT</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="text-ink font-medium text-sm font-display">
                  {nextProject.title}
                </div>
              </Link>
            )}
          </nav>
        </div>
      </Container>
    </div>
  );
}
