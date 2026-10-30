import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="py-24 md:py-36">
      <Container size="wide">
        <div className="p-8 sm:p-12 md:p-16 bg-surface border border-hairline relative overflow-hidden">
          {/* Accent Corner Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-lime" />

          <div className="max-w-3xl space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                03 // Professional Inquiries
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight">
                Let&apos;s build something <span className="italic">exceptional</span>.
              </h2>
              <p className="text-base sm:text-lg text-ink-muted font-light leading-relaxed max-w-xl">
                Open to conversations regarding high-impact full-stack roles,
                enterprise web architectures, and client engineering challenges.
              </p>
            </div>

            {/* Direct Verification Contacts */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="primary"
                className="gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{siteConfig.email}</span>
              </Button>

              <Button
                href={siteConfig.socials.linkedin}
                external
                variant="secondary"
                className="gap-2"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>

              <Button
                href={siteConfig.socials.github}
                external
                variant="ghost"
                className="gap-2"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Context Note */}
            <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-ink-faint">
              <span>Location: {siteConfig.location}</span>
              <span>Direct inquiries receive prompt responses</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

