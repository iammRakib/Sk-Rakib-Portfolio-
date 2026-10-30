import { siteConfig } from "@/data/site-config";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 md:px-12 lg:px-24 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Editorial Status Topbar */}
      <div className="flex items-center justify-between border-b border-hairline pb-4 text-xs font-mono uppercase tracking-widest text-ink-muted">
        <span className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-lime border border-ink" />
          <span>{siteConfig.location}</span>
        </span>
        <span>Phase 1 Scaffolding Active</span>
      </div>

      {/* Hero Headline */}
      <div className="py-24 md:py-32 space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          {siteConfig.role}
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight text-ink font-normal leading-none">
          {siteConfig.name}
        </h1>
        <p className="text-xl md:text-2xl text-ink-muted max-w-2xl font-light leading-relaxed">
          {siteConfig.shortBio}
        </p>
      </div>

      {/* Foundation Verification Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-hairline font-mono text-xs">
        <div className="p-6 bg-surface border border-hairline">
          <div className="text-ink-faint">01 // DESIGN TOKENS</div>
          <div className="mt-2 text-ink font-medium">Warm Off-White & Ink</div>
          <div className="mt-1 text-ink-muted">Canvas #F5F3EE · Ink #191919 · Lime #D9FF43</div>
        </div>
        <div className="p-6 bg-surface border border-hairline">
          <div className="text-ink-faint">02 // TYPOGRAPHY</div>
          <div className="mt-2 text-ink font-medium">Newsreader + Inter + Geist Mono</div>
          <div className="mt-1 text-ink-muted">Editorial Serif · Sans UI · Monospace Meta</div>
        </div>
        <div className="p-6 bg-surface border border-hairline">
          <div className="text-ink-faint">03 // STATUS</div>
          <div className="mt-2 text-ink font-medium">Phase 1 Complete</div>
          <div className="mt-1 text-ink-muted">Awaiting Phase 2 Authorization</div>
        </div>
      </div>
    </main>
  );
}
