import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Code2, Layers } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import {
  experiences,
  educationList,
  credentials,
  awards,
  skillCategories,
} from "@/data/experience";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "Engineering background, verified professional experience, technical skills matrix, and credentials of SK RAKIB.",
};

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <Container size="default">
        {/* Header */}
        <div className="border-b border-hairline pb-12 mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Profile // Engineering Background
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-ink tracking-tight">
            About {siteConfig.name}
          </h1>
          <p className="text-lg text-ink-muted font-light leading-relaxed max-w-2xl">
            Full-Stack Developer based in {siteConfig.location}, engineering
            enterprise multi-tenant SaaS modules, agentic copilot architectures,
            and design-faithful interfaces.
          </p>
        </div>

        <div className="space-y-20">
          {/* Engineering Philosophy */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Engineering Focus
            </h2>
            <div className="space-y-4 text-ink font-light leading-relaxed text-base sm:text-lg">
              <p>
                My work centers on the intersection of robust backend logic, defensive
                data modeling, and high-fidelity user interfaces. Whether structuring
                role-isolated database operations for healthcare practitioners or building
                human-in-the-loop review state machines for automated job hunting, I
                prioritize type safety, clear separation of concerns, and verified automated
                testing.
              </p>
              <p className="text-ink-muted text-base">
                I believe modern web applications succeed through disciplined simplicity:
                minimal external bloat, accessible semantic markup, zero unnecessary
                layout shifts, and authentic performance.
              </p>
            </div>
          </section>

          {/* Categorized Technical Skills Matrix */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-ink" />
                <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Technical Skills & Competencies
                </h2>
              </div>
              <span className="font-mono text-xs text-ink-faint">
                Categorized Matrix
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((cat) => (
                <div
                  key={cat.name}
                  className="p-6 bg-surface border border-hairline space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-ink-muted" />
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                        {cat.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-canvas border border-hairline font-mono text-xs text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Experience */}
          <section id="experience" className="space-y-6">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Experience Record
              </h2>
              <span className="font-mono text-xs text-ink-faint">
                Source: Verified Resume
              </span>
            </div>

            <div className="space-y-12">
              {experiences.map((exp) => (
                <article
                  key={exp.company}
                  className="space-y-4 p-6 bg-surface border border-hairline"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-hairline pb-4">
                    <div>
                      <h3 className="font-display text-2xl text-ink font-normal">
                        {exp.role}
                      </h3>
                      <div className="font-mono text-xs text-ink font-medium mt-1">
                        {exp.company} · {exp.location} ({exp.workMode})
                      </div>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      {exp.period}
                    </span>
                  </div>

                  {exp.award && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-ink bg-lime/30 px-2.5 py-1 border border-lime/60">
                      <Award className="w-3.5 h-3.5" />
                      <span>{exp.award}</span>
                    </div>
                  )}

                  <p className="text-sm text-ink-muted font-light leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="space-y-1.5 text-xs text-ink-muted font-light list-disc list-inside">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-canvas text-[11px] font-mono text-ink-muted border border-hairline"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Education & Academic Foundation */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-hairline pb-4">
              Education
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {educationList.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-6 bg-surface border border-hairline space-y-2 font-mono text-xs"
                >
                  <span className="text-ink-faint block">{edu.period}</span>
                  <h3 className="font-display text-xl text-ink font-normal font-sans">
                    {edu.degree}
                  </h3>
                  <div className="text-ink font-medium">{edu.institution}</div>
                  <div className="text-ink-muted">{edu.location}</div>
                  {edu.notes && (
                    <p className="text-ink-muted pt-2 text-[11px] font-light">
                      {edu.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Verified Programs */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-hairline pb-4">
              Completed Certifications & Programs
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className="p-5 bg-surface border border-hairline flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-ink mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-ink">
                      {cred.title}
                    </div>
                    <div className="font-mono text-xs text-ink-muted">
                      {cred.issuer} · <Badge variant="outline">Completed</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Honors */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted border-b border-hairline pb-4">
              Honors & Achievements
            </h2>

            <div className="space-y-4">
              {awards.map((award) => (
                <div
                  key={award.title}
                  className="p-5 bg-surface border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-ink" />
                      <h3 className="text-sm font-medium text-ink">
                        {award.title}
                      </h3>
                    </div>
                    <p className="text-xs text-ink-muted font-light pl-6">
                      {award.detail}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-ink-faint shrink-0 pl-6 sm:pl-0">
                    {award.organization} ({award.year})
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Next Steps */}
          <div className="pt-12 border-t border-hairline flex items-center justify-between font-mono text-xs">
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
        </div>
      </Container>
    </div>
  );
}
