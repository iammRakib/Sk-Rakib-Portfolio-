import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { experiences, educationList } from "@/data/experience";
import { Container } from "@/components/layout/Container";

export function ExperienceSnapshot() {
  const makaut = educationList[0];

  return (
    <section className="py-20 md:py-32 border-b border-hairline bg-surface/40">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8 mb-16">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              02 // Experience & Background
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-ink">
              Professional Trajectory
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md font-light">
            Verified roles across production SaaS applications, client deliverables,
            and competitive engineering recognitions.
          </p>
        </div>

        {/* Experience Timeline Rows */}
        <div className="space-y-12">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-hairline last:border-b-0"
            >
              <div className="md:col-span-4 space-y-1 font-mono text-xs">
                <span className="text-ink font-semibold uppercase tracking-wider block">
                  {exp.period}
                </span>
                <span className="text-ink-muted block">
                  {exp.location} · {exp.workMode}
                </span>
                {exp.award && (
                  <div className="pt-2 inline-flex items-center gap-1.5 text-ink font-medium text-[11px] bg-lime/30 px-2 py-0.5 border border-lime/60">
                    <Award className="w-3.5 h-3.5" />
                    <span>{exp.award}</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-8 space-y-3">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <h3 className="font-display text-2xl text-ink font-normal">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-sm text-ink-muted font-medium">
                    {exp.company}
                  </span>
                </div>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  {exp.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-canvas text-[11px] font-mono text-ink-muted border border-hairline"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education Snapshot */}
          {makaut && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6">
              <div className="md:col-span-4 space-y-1 font-mono text-xs">
                <span className="text-ink font-semibold uppercase tracking-wider block">
                  {makaut.period}
                </span>
                <span className="text-ink-muted block">{makaut.location}</span>
              </div>
              <div className="md:col-span-8 space-y-1">
                <h3 className="font-display text-xl text-ink font-normal">
                  {makaut.degree}
                </h3>
                <div className="font-mono text-xs text-ink-muted">
                  {makaut.institution}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* View Full About Profile Link */}
        <div className="mt-16 pt-8 border-t border-hairline flex items-center justify-between font-mono text-xs text-ink-muted">
          <span>Curious about certifications and hackathons?</span>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-ink font-semibold group"
          >
            <span className="hover-underline-rtl">Read Complete Background & Credentials</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

