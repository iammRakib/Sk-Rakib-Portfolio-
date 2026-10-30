import { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description:
    "Direct communication channels, verified social profiles, and collaboration inquiries for SK RAKIB.",
};

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24">
      <Container size="default">
        {/* Header */}
        <div className="border-b border-hairline pb-12 mb-16 space-y-4 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            04 // Communication & Inquiries
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-ink tracking-tight">
            Get in Touch
          </h1>
          <p className="text-lg text-ink-muted font-light leading-relaxed">
            I am currently open to conversations regarding high-impact full-stack
            software engineering positions, client SaaS development, and technical
            collaborations.
          </p>
        </div>

        {/* Primary Contact Channel */}
        <div className="space-y-12">
          <div className="p-8 sm:p-12 bg-surface border border-hairline space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
              Direct Primary Channel
            </span>
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl text-ink font-normal">
                Direct Email Dispatch
              </h2>
              <p className="text-sm text-ink-muted font-light leading-relaxed max-w-xl">
                Send an email directly with details regarding your project scope,
                engineering requirements, or role specifications.
              </p>
            </div>

            <div className="pt-2">
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="primary"
                className="gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{siteConfig.email}</span>
              </Button>
            </div>
          </div>

          {/* Professional Channels Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* LinkedIn */}
            <div className="p-8 bg-surface border border-hairline space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                  Professional Network
                </span>
                <h3 className="font-display text-2xl text-ink font-normal">
                  LinkedIn
                </h3>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  Connect for professional networking, verified recommendations, and career updates.
                </p>
              </div>
              <div className="pt-4 border-t border-hairline">
                <Button
                  href={siteConfig.socials.linkedin}
                  external
                  variant="secondary"
                  className="w-full justify-between"
                >
                  <span>linkedin.com/in/skrakib007</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* GitHub */}
            <div className="p-8 bg-surface border border-hairline space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                  Open Source & Code
                </span>
                <h3 className="font-display text-2xl text-ink font-normal">
                  GitHub
                </h3>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  Inspect public repositories, algorithmic solutions, and full-stack side projects.
                </p>
              </div>
              <div className="pt-4 border-t border-hairline">
                <Button
                  href={siteConfig.socials.github}
                  external
                  variant="secondary"
                  className="w-full justify-between"
                >
                  <span>github.com/iammRakib</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Regional Details */}
          <div className="p-6 bg-surface/50 border border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-ink" />
              <span>Location: {siteConfig.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-ink" />
              <span>Timezone: India Standard Time (UTC+5:30)</span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

