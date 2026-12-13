import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/layout/Container";
import {
  CareerOSVisual,
  VirtualOfficeVisual,
  SpendWiseVisual,
  PolarMissionVisual,
  SchoolGuardVisual,
  EdufyVisual,
  YachVisual,
} from "./ProjectVisuals";

export function SelectedWork() {
  const careerOs = projects.find((p) => p.slug === "careeros")!;
  const virtualOffice = projects.find((p) => p.slug === "virtual-office")!;
  const spendwise = projects.find((p) => p.slug === "spendwise")!;
  const polarMission = projects.find((p) => p.slug === "polar-mission")!;
  const schoolGuard = projects.find((p) => p.slug === "school-guard")!;
  const edufy = projects.find((p) => p.slug === "edufy-next")!;
  const yach = projects.find((p) => p.slug === "yach")!;

  return (
    <section className="py-20 md:py-32 border-b border-hairline bg-canvas">
      <Container size="wide">
        {/* Section Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8 mb-16">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lime" />
              <span>{"01 // Selected Work & Systems"}</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
              Featured Systems & Applications
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md font-light leading-relaxed">
            Evidence-based architectural case studies distinguishing verified individual contributions,
            stateless data architectures, and active engineering initiatives.
          </p>
        </div>

        {/* Asymmetric Image-Led Project Stream */}
        <div className="space-y-24 md:space-y-36">
          {/* Project 1: CareerOS v2 (Flagship Active Monorepo) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-surface/30 p-6 sm:p-8 md:p-12 border border-hairline hover:border-hairline-strong transition-all">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-ink-faint">
                  {`${careerOs.number} //`}
                </span>
                <Badge variant="status-in-progress">In Progress</Badge>
                <Badge variant="outline">{careerOs.category}</Badge>
                <span className="font-mono text-xs text-ink-faint">
                  {careerOs.timeline}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl md:text-4xl text-ink font-normal">
                  <Link href={`/work/${careerOs.slug}`} className="hover:underline">
                    {careerOs.title}
                  </Link>
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {careerOs.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed font-light pt-1">
                  {careerOs.summary}
                </p>
              </div>

              {/* Verified Implemented Capabilities */}
              <div className="space-y-2 text-xs font-mono text-ink-muted bg-canvas p-4 border border-hairline">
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
              <div className="flex flex-wrap gap-1.5 pt-1">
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
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink font-semibold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="font-mono text-[11px] text-ink-faint">
                  Private Repository
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <CareerOSVisual />
            </div>
          </article>

          {/* Project 2: VirtualOffice (Enterprise SaaS at Kyptronix LLP) */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-surface/30 p-6 sm:p-8 md:p-12 border border-hairline hover:border-hairline-strong transition-all">
            <div className="lg:col-span-7">
              <VirtualOfficeVisual />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-ink-faint">
                  {`${virtualOffice.number} //`}
                </span>
                <Badge variant="default">{virtualOffice.category}</Badge>
                <span className="font-mono text-xs text-ink-muted">
                  Client: {virtualOffice.clientOrContext}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl md:text-4xl text-ink font-normal">
                  <Link href={`/work/${virtualOffice.slug}`} className="hover:underline">
                    {virtualOffice.title}
                  </Link>
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {virtualOffice.tagline}
                </p>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed font-light pt-1">
                  {virtualOffice.summary}
                </p>
              </div>

              {/* Explicit Attribution of Personal Contributions */}
              <div className="p-4 bg-canvas border border-hairline space-y-2">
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
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink font-semibold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Project 3 & 4 Grid: SpendWise & Polar Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Project 3: SpendWise (Personal Full-Stack Product) */}
            <article className="p-6 sm:p-8 bg-surface/30 border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${spendwise.number} //`}
                    </span>
                    <Badge variant="default">{spendwise.category}</Badge>
                  </div>
                  <span className="font-mono text-xs text-ink-faint">
                    {spendwise.timeline}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl md:text-3xl text-ink font-normal">
                    <Link href={`/work/${spendwise.slug}`} className="hover:underline">
                      {spendwise.title}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Full-Stack Personal Financial Management Platform
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed font-light">
                    {spendwise.summary}
                  </p>
                </div>

                <SpendWiseVisual />

                <div className="space-y-2 text-xs font-mono text-ink-muted">
                  <div className="text-ink font-semibold uppercase tracking-wider text-[11px]">
                    Technical Implementation:
                  </div>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>JWT auth, bcrypt hashing & per-user MongoDB isolation</li>
                    <li>Date filtering REST endpoints with category analytics</li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-between">
                <Link
                  href={`/work/${spendwise.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink font-semibold"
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
            </article>

            {/* Project 4: Polar Mission (Frontend & Design Fidelity Callout) */}
            <article className="p-6 sm:p-8 bg-surface/30 border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${polarMission.number} //`}
                    </span>
                    <Badge variant="outline">{polarMission.category}</Badge>
                  </div>
                  <span className="font-mono text-xs text-ink-faint">
                    {polarMission.timeline}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl md:text-3xl text-ink font-normal">
                    <Link href={`/work/${polarMission.slug}`} className="hover:underline">
                      {polarMission.title}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {polarMission.tagline}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed font-light">
                    {polarMission.summary} Translated comprehensive Figma design specifications into
                    modular React components with high visual fidelity, custom typography scales, and
                    consistent responsive behavior.
                  </p>
                </div>

                <PolarMissionVisual />

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {polarMission.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-surface text-[11px] font-mono text-ink-muted border border-hairline"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/work/${polarMission.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink font-semibold"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {polarMission.liveUrl && (
                  <a
                    href={polarMission.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-ink text-canvas hover:bg-ink/90 text-xs font-mono uppercase tracking-wider border border-ink shadow-sm"
                  >
                    <span>Visit polarmission.io</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          </div>

          {/* Projects 05, 06, 07 Tri-Card Showcase */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Additional Engineering Systems
              </span>
              <span className="font-mono text-xs text-ink-faint">
                3 Production Implementations
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* School Guard */}
              <article className="p-6 bg-surface/30 border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${schoolGuard.number} //`}
                    </span>
                    <Badge variant="outline">{schoolGuard.category}</Badge>
                  </div>
                  <h4 className="font-display text-xl text-ink font-normal">
                    <Link href={`/work/${schoolGuard.slug}`} className="hover:underline">
                      {schoolGuard.title}
                    </Link>
                  </h4>
                  <SchoolGuardVisual />
                  <p className="text-xs text-ink-muted leading-relaxed font-light">
                    {schoolGuard.summary}
                  </p>
                </div>
                <Link
                  href={`/work/${schoolGuard.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-ink hover:underline font-semibold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </article>

              {/* Edufy */}
              <article className="p-6 bg-surface/30 border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${edufy.number} //`}
                    </span>
                    <Badge variant="outline">{edufy.category}</Badge>
                  </div>
                  <h4 className="font-display text-xl text-ink font-normal">
                    <Link href={`/work/${edufy.slug}`} className="hover:underline">
                      {edufy.title}
                    </Link>
                  </h4>
                  <EdufyVisual />
                  <p className="text-xs text-ink-muted leading-relaxed font-light">
                    {edufy.summary}
                  </p>
                </div>
                <Link
                  href={`/work/${edufy.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-ink hover:underline font-semibold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </article>

              {/* YACH */}
              <article className="p-6 bg-surface/30 border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-faint">
                      {`${yach.number} //`}
                    </span>
                    <Badge variant="outline">{yach.category}</Badge>
                  </div>
                  <h4 className="font-display text-xl text-ink font-normal">
                    <Link href={`/work/${yach.slug}`} className="hover:underline">
                      {yach.title}
                    </Link>
                  </h4>
                  <YachVisual />
                  <p className="text-xs text-ink-muted leading-relaxed font-light">
                    {yach.summary}
                  </p>
                </div>
                <Link
                  href={`/work/${yach.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-ink hover:underline font-semibold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </article>
            </div>
          </div>
        </div>

        {/* View Full Archive Footer Link */}
        <div className="mt-20 pt-8 border-t border-hairline flex items-center justify-between font-mono text-xs text-ink-muted">
          <span>Explore all 7 evidence-based case studies</span>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-ink font-semibold group"
          >
            <span className="hover-underline-rtl">View Complete Project Archive ({projects.length})</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
