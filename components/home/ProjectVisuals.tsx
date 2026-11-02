import Image from "next/image";
import { Shield, Lock, CheckCircle2, Terminal, Compass, BookOpen, CheckSquare } from "lucide-react";

export function CareerOSVisual() {
  return (
    <div className="w-full h-full min-h-[340px] bg-ink text-canvas p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-ink/40 shadow-2xl relative overflow-hidden group">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Terminal / Interface Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-canvas/15 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-lime border border-ink/40 shadow-[0_0_8px_rgba(217,255,67,0.6)]" />
          <span className="text-canvas font-semibold tracking-wider">
            careeros-v2 // candidate-copilot
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] tracking-widest uppercase bg-lime/10 text-lime px-2 py-0.5 border border-lime/30">
            ACTIVE MONOREPO ARCHITECTURE
          </span>
        </div>
      </div>

      {/* State Machine Pipeline Visualization */}
      <div className="relative z-10 py-6 space-y-4">
        <div className="flex items-center justify-between text-canvas/60 text-[11px] uppercase tracking-wider">
          <span>Candidate State Machine Lifecycle</span>
          <span className="text-lime text-[10px]">Deterministic Pipeline</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div className="p-3 bg-canvas/5 border border-canvas/10 flex flex-col justify-between h-20 transition-colors group-hover:border-lime/30">
            <span className="text-lime font-bold">01 FIND</span>
            <span className="text-canvas/80 text-[10px]">Job Discovery Engine</span>
          </div>
          <div className="p-3 bg-canvas/5 border border-canvas/10 flex flex-col justify-between h-20 transition-colors group-hover:border-lime/30">
            <span className="text-lime font-bold">02 TAILOR</span>
            <span className="text-canvas/80 text-[10px]">Resume Comparison Diff</span>
          </div>
          <div className="p-3 bg-canvas/5 border border-canvas/10 flex flex-col justify-between h-20 transition-colors group-hover:border-lime/30">
            <span className="text-lime font-bold">03 APPROVE</span>
            <span className="text-canvas/80 text-[10px]">Human-in-the-Loop Gate</span>
          </div>
          <div className="p-3 bg-canvas/5 border border-canvas/10 flex flex-col justify-between h-20 transition-colors group-hover:border-lime/30">
            <span className="text-lime font-bold">04 TRACK</span>
            <span className="text-canvas/80 text-[10px]">Immutable Audit Trail</span>
          </div>
        </div>
      </div>

      {/* Verified Security & Test Badges */}
      <div className="relative z-10 pt-4 border-t border-canvas/15 flex flex-wrap items-center justify-between gap-3 text-[10px] text-canvas/70">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-lime">
            <Lock className="w-3.5 h-3.5" />
            <span>AES-256-GCM Tokens at Rest</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-canvas/90">
            <Shield className="w-3.5 h-3.5 text-canvas/60" />
            <span>HMAC OAuth State</span>
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 text-canvas/90 bg-canvas/10 px-2 py-0.5 border border-canvas/10">
          <CheckCircle2 className="w-3.5 h-3.5 text-lime" />
          <span>192 Unit & 8 Playwright Tests</span>
        </div>
      </div>
    </div>
  );
}

export function VirtualOfficeVisual() {
  return (
    <div className="w-full h-full min-h-[340px] bg-surface border border-hairline overflow-hidden flex flex-col shadow-lg group">
      {/* Browser Navigation Bar */}
      <div className="h-9 px-4 bg-canvas border-b border-hairline flex items-center justify-between font-mono text-[10px] text-ink-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-ink/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink/20" />
        </div>
        <span className="tracking-wider uppercase font-semibold text-ink">
          VirtualOffice // Multi-Tenant SaaS Shell
        </span>
        <span className="text-ink-muted">Kyptronix LLP</span>
      </div>

      {/* Split Screenshot Showcase */}
      <div className="relative flex-1 min-h-[260px] bg-canvas grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
        {/* Main Tablet Workflow Screenshot */}
        <div className="sm:col-span-7 relative h-full min-h-[220px] bg-surface/50 border-r border-hairline p-2">
          <Image
            src="/images/virtual-office-tablet.png"
            alt="VirtualOffice verified tablet layout with navigation drawer open, illustrating doctor-patient and accounting module access"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Desktop Interface Callout & Architecture Details */}
        <div className="sm:col-span-5 p-5 bg-surface/30 flex flex-col justify-between font-mono text-xs">
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-wider text-ink-faint">
              Module Contributions
            </div>
            <div className="space-y-2 text-[11px] text-ink">
              <div className="p-2 bg-canvas border border-hairline">
                <span className="font-semibold block text-ink">01. Healthcare Module</span>
                <span className="text-ink-muted text-[10px] block">Doctor-patient workflows & telemedicine</span>
              </div>
              <div className="p-2 bg-canvas border border-hairline">
                <span className="font-semibold block text-ink">02. Accounting Module</span>
                <span className="text-ink-muted text-[10px] block">Role-specific ledger & financial permissions</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-hairline text-[10px] text-ink-muted">
            Responsive Tablet Drawer UX
          </div>
        </div>
      </div>

      {/* Attribution Footnote */}
      <div className="px-4 py-2.5 bg-canvas border-t border-hairline font-mono text-[10px] text-ink-muted flex items-center justify-between">
        <span>Verified Kyptronix LLP Team Contribution</span>
        <span className="text-ink font-medium">Node.js · Express · MongoDB · WebSockets</span>
      </div>
    </div>
  );
}

export function SpendWiseVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-surface p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-hairline shadow-md group">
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

export function PolarMissionVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-[#0F172A] text-slate-100 p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-slate-800 shadow-md relative overflow-hidden group">
      {/* Arctic Glow Motif */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-sky-400" />
          <span className="text-slate-200 font-semibold tracking-wider">
            polarmission.io // Arctic Platform
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase bg-sky-950/80 text-sky-300 px-2 py-0.5 border border-sky-800">
          APPROVED PUBLIC LINK
        </span>
      </div>

      {/* Design System Fidelity Matrix */}
      <div className="relative z-10 py-6 space-y-4">
        <div className="text-slate-400 text-[10px] uppercase tracking-wider">
          Figma-to-Code Precision & Design Tokens
        </div>
        <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
          <div className="p-3 bg-slate-900/80 border border-slate-800">
            <span className="text-sky-400 block font-bold">100%</span>
            <span className="text-slate-400 text-[10px]">Layout Fidelity</span>
          </div>
          <div className="p-3 bg-slate-900/80 border border-slate-800">
            <span className="text-sky-400 block font-bold">Tailwind</span>
            <span className="text-slate-400 text-[10px]">CSS Tokens</span>
          </div>
          <div className="p-3 bg-slate-900/80 border border-slate-800">
            <span className="text-sky-400 block font-bold">Mobile</span>
            <span className="text-slate-400 text-[10px]">Adaptive Viewports</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
        <span>Frontend Architecture & Polish</span>
        <span className="text-sky-400 font-medium">Figma · Tailwind · TypeScript</span>
      </div>
    </div>
  );
}

export function SchoolGuardVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-surface border border-hairline overflow-hidden flex flex-col shadow-md group">
      {/* Header */}
      <div className="h-9 px-4 bg-canvas border-b border-hairline flex items-center justify-between font-mono text-[10px] text-ink-muted">
        <span className="font-semibold text-ink uppercase tracking-wider">
          School Guard // Visitor Kiosk
        </span>
        <span className="text-ink-faint">Kyptronix Client Project</span>
      </div>

      {/* Real Screenshots Grid */}
      <div className="grid grid-cols-2 flex-1 bg-canvas gap-px border-b border-hairline">
        <div className="relative h-40 bg-surface/50">
          <Image
            src="/images/school-guard-visitor.jpg"
            alt="School Guard verified visitor check-in form"
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="relative h-40 bg-surface/50">
          <Image
            src="/images/school-guard-kiosk.jpg"
            alt="School Guard kiosk terminal interface"
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 bg-canvas font-mono text-[10px] text-ink-muted flex items-center justify-between">
        <span>Real Kiosk & Badge Printing Flow</span>
        <span className="text-ink">React · Node · Express</span>
      </div>
    </div>
  );
}

export function EdufyVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-surface p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-hairline shadow-md group">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-ink" />
          <span className="text-ink font-semibold tracking-wider">
            Edufy // Learning Management Platform
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase bg-canvas px-2 py-0.5 border border-hairline text-ink-muted">
          App Router Architecture
        </span>
      </div>

      {/* Curriculum & Enrollment Breakdown */}
      <div className="py-6 space-y-3">
        <div className="text-[10px] uppercase tracking-wider text-ink-faint">
          Role-Based Access & Enrollment Modules
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
          <div className="p-2.5 bg-canvas border border-hairline">
            <span className="font-semibold block text-ink">Student</span>
            <span className="text-ink-muted">Lesson Streaming</span>
          </div>
          <div className="p-2.5 bg-canvas border border-hairline">
            <span className="font-semibold block text-ink">Instructor</span>
            <span className="text-ink-muted">Curriculum Upload</span>
          </div>
          <div className="p-2.5 bg-canvas border border-hairline">
            <span className="font-semibold block text-ink">Admin</span>
            <span className="text-ink-muted">Billing & RBAC</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-hairline flex items-center justify-between text-[10px] text-ink-muted">
        <span>Next.js App Router · MongoDB · REST API</span>
        <span className="text-ink font-medium">Full-Stack Implementation</span>
      </div>
    </div>
  );
}

export function YachVisual() {
  return (
    <div className="w-full h-full min-h-[300px] bg-ink text-canvas p-6 md:p-8 flex flex-col justify-between font-mono text-xs border border-ink/40 shadow-md group">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-canvas/15 pb-4">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-lime" />
          <span className="text-canvas font-semibold tracking-wider">
            YACH // Automated QA Suite
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase bg-lime/10 text-lime px-2 py-0.5 border border-lime/30">
          CI/CD REGRESSION
        </span>
      </div>

      {/* Test Matrix */}
      <div className="py-6 space-y-3">
        <div className="text-[10px] uppercase tracking-wider text-canvas/60">
          Cross-Browser Automated Assertions
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
          <div className="p-2.5 bg-canvas/5 border border-canvas/10">
            <span className="text-lime font-bold block">100%</span>
            <span className="text-canvas/70">Desktop Chrome</span>
          </div>
          <div className="p-2.5 bg-canvas/5 border border-canvas/10">
            <span className="text-lime font-bold block">100%</span>
            <span className="text-canvas/70">WebKit / Safari</span>
          </div>
          <div className="p-2.5 bg-canvas/5 border border-canvas/10">
            <span className="text-lime font-bold block">100%</span>
            <span className="text-canvas/70">Mobile Devices</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-canvas/15 flex items-center justify-between text-[10px] text-canvas/70">
        <span>Playwright · Jest · CI Matrix</span>
        <span className="text-lime font-medium">Automated Safety</span>
      </div>
    </div>
  );
}
