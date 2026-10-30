import Image from "next/image";
import { Shield, Lock, CheckCircle2, Terminal } from "lucide-react";

export function CareerOSVisual() {
  return (
    <div className="w-full h-full min-h-[320px] bg-ink text-canvas p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-ink/40 shadow-inner">
      {/* Terminal / Interface Header */}
      <div className="flex items-center justify-between border-b border-canvas/15 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-lime" />
          <span className="text-canvas font-semibold tracking-wider">
            careeros-v2 // candidate-copilot
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase bg-canvas/10 text-lime px-2 py-0.5 rounded">
          Monorepo Architecture
        </span>
      </div>

      {/* State Machine Pipeline Visualization */}
      <div className="py-6 space-y-4">
        <div className="text-canvas/60 text-[11px] uppercase tracking-wider">
          State Machine Lifecycle (Audited & Tested)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div className="p-2.5 bg-canvas/5 border border-canvas/10 flex flex-col gap-1">
            <span className="text-lime">01 FIND</span>
            <span className="text-canvas/70 text-[10px]">Registry Scrapers</span>
          </div>
          <div className="p-2.5 bg-canvas/5 border border-canvas/10 flex flex-col gap-1">
            <span className="text-lime">02 TAILOR</span>
            <span className="text-canvas/70 text-[10px]">Resume Comparison</span>
          </div>
          <div className="p-2.5 bg-canvas/5 border border-canvas/10 flex flex-col gap-1">
            <span className="text-lime">03 APPROVE</span>
            <span className="text-canvas/70 text-[10px]">Human-in-the-Loop</span>
          </div>
          <div className="p-2.5 bg-canvas/5 border border-canvas/10 flex flex-col gap-1">
            <span className="text-lime">04 TRACK</span>
            <span className="text-canvas/70 text-[10px]">Event Audit Trail</span>
          </div>
        </div>
      </div>

      {/* Verified Security & Test Badges */}
      <div className="pt-4 border-t border-canvas/15 flex flex-wrap items-center justify-between gap-3 text-[10px] text-canvas/70">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-lime">
            <Lock className="w-3 h-3" />
            <span>AES-256-GCM Tokens</span>
          </span>
          <span className="inline-flex items-center gap-1 text-canvas">
            <Shield className="w-3 h-3" />
            <span>HMAC CSRF Guards</span>
          </span>
        </div>
        <div className="flex items-center gap-1 text-canvas/80">
          <CheckCircle2 className="w-3 h-3 text-lime" />
          <span>192 Unit & 8 E2E Tests</span>
        </div>
      </div>
    </div>
  );
}

export function SpendWiseVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-surface p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-hairline">
      {/* App Bar */}
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-ink" />
          <span className="text-ink font-semibold tracking-wider">
            SpendWise // Expense Tracker
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase bg-canvas px-2 py-0.5 border border-hairline text-ink-muted">
          Per-User Data Isolation
        </span>
      </div>

      {/* Simulated Analytics & Categorization */}
      <div className="py-6 space-y-3">
        <div className="flex items-baseline justify-between text-ink">
          <span className="text-xs uppercase tracking-wider text-ink-muted">
            Categorized Expenses
          </span>
          <span className="text-xs font-semibold">MongoDB Atlas Aggregate</span>
        </div>
        
        {/* Category Distribution Bar */}
        <div className="w-full h-3 bg-canvas border border-hairline flex overflow-hidden">
          <div className="w-[45%] bg-ink" title="Housing & Utilities" />
          <div className="w-[30%] bg-ink-muted" title="Food & Dining" />
          <div className="w-[15%] bg-lime" title="Education & Tech" />
          <div className="w-[10%] bg-ink-faint" title="Transit" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[10px] text-ink-muted">
          <div>Housing (45%)</div>
          <div>Food (30%)</div>
          <div className="text-ink font-semibold">Education (15%)</div>
          <div>Transit (10%)</div>
        </div>
      </div>

      {/* Verified Stack Footnote */}
      <div className="pt-4 border-t border-hairline flex items-center justify-between text-[10px] text-ink-muted">
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3 text-ink" />
          <span>Express REST API · JWT · bcrypt</span>
        </div>
        <span>Vanilla JS Client</span>
      </div>
    </div>
  );
}

export function VirtualOfficeVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-surface border border-hairline overflow-hidden flex flex-col">
      {/* Browser Bar */}
      <div className="h-9 px-4 bg-canvas/80 border-b border-hairline flex items-center justify-between font-mono text-[10px] text-ink-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-ink/20" />
          <span className="w-2 h-2 rounded-full bg-ink/20" />
          <span className="w-2 h-2 rounded-full bg-ink/20" />
        </div>
        <span className="tracking-wider uppercase">
          VirtualOffice // Multi-Tenant Shell
        </span>
        <span className="text-ink font-semibold">Kyptronix LLP</span>
      </div>

      {/* Verified Screenshot Container */}
      <div className="relative flex-1 min-h-[260px] bg-canvas flex items-center justify-center p-3">
        <Image
          src="/images/virtual-office-tablet.png"
          alt="VirtualOffice verified tablet layout with navigation drawer open, illustrating doctor-patient and accounting module access"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
          priority={false}
        />
      </div>

      {/* Attribution Footnote */}
      <div className="px-4 py-2.5 bg-canvas border-t border-hairline font-mono text-[10px] text-ink-muted flex items-center justify-between">
        <span>Contributions: Healthcare & Accounting Modules</span>
        <span className="text-ink">React 19 · Express · Mongoose</span>
      </div>
    </div>
  );
}

