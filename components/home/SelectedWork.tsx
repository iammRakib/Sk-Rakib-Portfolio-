import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/layout/Container";
import {
  CareerOSVisual,
  VirtualOfficeVisual,
  SpendWiseVisual,
} from "./ProjectVisuals";

export function SelectedWork() {
  const careerOs = projects.find((p) => p.slug === "careeros")!;
  const virtualOffice = projects.find((p) => p.slug === "virtual-office")!;
  const spendwise = projects.find((p) => p.slug === "spendwise")!;
  const polarMission = projects.find((p) => p.slug === "polar-mission")!;

  return (
    <section className="py-20 md:py-32 border-b border-hairline">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8 mb-16">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              01 // Selected Engineering
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
              Featured Systems & Applications
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md font-light">
            Curated case studies distinguishing verified individual contributions,
            stateless data architectures, and active engineering initiatives.
          </p>
        </div>

        {/* Asymmetric Project Showcase */}
        <div className="space-y-20 md:space-y-28">
          {/* Project 1: CareerOS v2 (Flagship Active Monorepo) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="status-in-progress">In Progress</Badge>
                <Badge variant="outline">{careerOs.category}</Badge>
                <span className="font-mono text-xs text-ink-faint">
                  {careerOs.timeline}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl md:text-4xl text-ink font-normal">
                  {careerOs.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {careerOs.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed font-light">
                  {careerOs.summary}
                </p>
              </div>

              {/* Verified Implemented Capabilities */}
              <div className="space-y-2 text-xs font-mono text-ink-muted">
                <div className="text-ink font-semibold uppercase tracking-wider text-[11px]">
                  Verified Implemented Architecture:
                </div>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>Next.js 14 Web Client & Express 4 API monorepo</li>
                  <li>AES-256-GCM token encryption & HMAC CSRF state</li>
                  <li>Application Tracker with state machine auditing</li>
                  <li>192 passing unit tests & 8 Playwright E2E tests</li>
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {careerOs.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-surface text-[11px] font-mono text-ink-muted border border-hairline"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  href={`/work/${careerOs.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="font-mono text-[11px] text-ink-faint">
                  (Private Repository)
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <CareerOSVisual />
            </div>
          </article>

          {/* Project 2: VirtualOffice (Enterprise SaaS at Kyptronix LLP) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <VirtualOfficeVisual />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{virtualOffice.category}</Badge>
                <span className="font-mono text-xs text-ink-muted">
                  Client: {virtualOffice.clientOrContext}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl md:text-4xl text-ink font-normal">
                  {virtualOffice.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {virtualOffice.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed font-light">
                  {virtualOffice.summary}
                </p>
              </div>

              {/* Explicit Attribution of Personal Contributions */}
              <div className="p-4 bg-surface border border-hairline space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink font-semibold">
                  Personal Module Contributions:
                </div>
                <p className="text-xs text-ink-muted leading-relaxed font-light">
                  {virtualOffice.teamContext} Implemented doctor-patient appointment workflows,
                  prescription and medical report pipelines, real-time video consultation
                  integration, and role-specific accounting operational flows.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {virtualOffice.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-surface text-[11px] font-mono text-ink-muted border border-hairline"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href={`/work/${virtualOffice.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Project 3: SpendWise (Personal Full-Stack Product) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{spendwise.category}</Badge>
                <span className="font-mono text-xs text-ink-faint">
                  {spendwise.timeline}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl md:text-4xl text-ink font-normal">
                  {spendwise.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {spendwise.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed font-light">
                  {spendwise.summary}
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono text-ink-muted">
                <div className="text-ink font-semibold uppercase tracking-wider text-[11px]">
                  Key Technical Features:
                </div>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>JWT authentication & bcrypt password hashing</li>
                  <li>Per-user private tenant data access on MongoDB Atlas</li>
                  <li>Categorized expense management & date filtering REST endpoints</li>
                  <li>Interactive category distribution chart visualization</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {spendwise.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-surface text-[11px] font-mono text-ink-muted border border-hairline"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-6">
                <Link
                  href={`/work/${spendwise.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {spendwise.repoUrl && (
                  <a
                    href={spendwise.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-ink-muted hover:text-ink"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <SpendWiseVisual />
            </div>
          </article>

          {/* Project 4: Polar Mission (Frontend & Design Fidelity Callout) */}
          <article className="p-8 md:p-12 bg-surface border border-hairline grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{polarMission.category}</Badge>
                <span className="font-mono text-xs text-ink-faint">
                  {polarMission.timeline}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-ink font-normal">
                {polarMission.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed font-light">
                {polarMission.summary} Translated comprehensive Figma design specifications into
                modular React components with high visual fidelity, custom typography scales, and
                consistent responsive behavior.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {polarMission.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-canvas text-[11px] font-mono text-ink-muted border border-hairline"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col md:items-end justify-center gap-3">
              <Link
                href={`/work/${polarMission.slug}`}
                className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {polarMission.liveUrl && (
                <a
                  href={polarMission.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-ink text-canvas hover:bg-ink/90 text-xs font-mono uppercase tracking-wider border border-ink"
                >
                  <span>Visit polarmission.io</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </article>
        </div>

        {/* View Full Archive Footer Link */}
        <div className="mt-20 pt-8 border-t border-hairline flex items-center justify-between font-mono text-xs text-ink-muted">
          <span>Looking for more implementations?</span>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-ink hover:underline font-semibold"
          >
            <span>View Complete Project Archive ({projects.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

