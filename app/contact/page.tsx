import { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { LocalTime } from "@/components/contact/LocalTime";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description:
    "Direct communication channels, verified social profiles, and collaboration inquiries for SK RAKIB.",
};

export default function ContactPage() {
  const inquiryShortcuts = [
    {
      label: "Full-Stack Software Engineering Role",
      subject: "Full-Stack Role Inquiry — SK RAKIB",
      body: `Hi SK RAKIB,%0D%0A%0D%0AWe are interested in discussing a full-stack engineering role with you.%0D%0A%0D%0ACompany / Team:%0D%0ARole Scope:%0D%0ATechnology Stack:`,
    },
    {
      label: "Client Project / SaaS Development",
      subject: "Client Project Inquiry — SK RAKIB",
      body: `Hi SK RAKIB,%0D%0A%0D%0AWe would like to consult with you on an upcoming software project.%0D%0A%0D%0AProject Overview:%0D%0AExpected Timeline:%0D%0AKey Deliverables:`,
    },
    {
      label: "Technical Architecture & Collaboration",
      subject: "Technical Collaboration — SK RAKIB",
      body: `Hi SK RAKIB,%0D%0A%0D%0AI'd love to connect regarding technical architecture or open-source collaboration.%0D%0A%0D%0ATopic:`,
    },
  ];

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
                engineering requirements, or role specifications. Responses are usually dispatched within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="primary"
                className="gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{siteConfig.email}</span>
              </Button>

              <CopyEmailButton email={siteConfig.email} />
            </div>
          </div>

          {/* Quick Mailto Shortcuts */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-hairline pb-3">
              <MessageSquare className="w-4 h-4 text-ink" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Pre-Formatted Inquiries
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {inquiryShortcuts.map((shortcut) => (
                <a
                  key={shortcut.label}
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(shortcut.subject)}&body=${shortcut.body}`}
                  className="p-5 bg-surface border border-hairline hover:border-hairline-strong transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-ink-faint uppercase tracking-wider block">
                      Quick Dispatch
                    </span>
                    <span className="text-sm font-medium text-ink group-hover:underline block">
                      {shortcut.label}
                    </span>
                  </div>
                  <div className="pt-4 flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span>Draft email</span>
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              ))}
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

          {/* Regional Details & Live Local Time */}
          <div className="p-6 bg-surface/50 border border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-ink" />
              <span>Location: {siteConfig.location}</span>
            </div>
            <LocalTime />
          </div>
        </div>
      </Container>
    </div>
  );
}
