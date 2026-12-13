import { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { WorkList } from "@/components/work/WorkList";

export const metadata: Metadata = {
  title: `Selected Work — ${siteConfig.name}`,
  description:
    "A comprehensive record of production SaaS vertical modules, independent full-stack products, active agentic initiatives, and frontend implementations.",
};

export default function WorkPage() {
  return (
    <div className="py-10 sm:py-14 md:py-16 min-h-screen">
      <Container size="wide">
        {/* Centered Page Header */}
        <div className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Eyebrow */}
          <span className="font-mono text-xs uppercase tracking-widest text-ink/70 font-semibold mb-3">
            ARCHIVE // ALL PROJECTS
          </span>

          {/* Large Headline: Work Archive with Electric-Lime Highlighter Stroke */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-sans tracking-tight text-ink font-bold leading-none mb-6">
            <span className="sr-only">Selected Work — </span>
            <span className="font-extrabold mr-2 sm:mr-3">Work</span>
            <span className="relative inline-block isolate italic font-bold">
              <span className="relative z-10">Archive</span>
              <span
                className="absolute -bottom-1 sm:-bottom-1.5 left-0 right-0 h-2.5 sm:h-3.5 bg-[#CEFF1A] rounded-full -rotate-1 pointer-events-none z-0"
                aria-hidden="true"
              />
            </span>
          </h1>

          {/* Two-Line Subtitle */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-ink/75 font-normal leading-relaxed max-w-2xl px-4">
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
