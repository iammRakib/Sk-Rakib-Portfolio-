"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutFolderArchive() {
  const [activeFolderTab, setActiveFolderTab] = useState<
    "careeros" | "virtualoffice" | "metrics"
  >("careeros");

  return (
    <section className="my-14 sm:my-18">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
          <h3 className="font-minecraft text-xs sm:text-sm font-bold uppercase text-ink tracking-wider">
            CAREEROS V2 // PRODUCTION ARCHIVE
          </h3>
        </div>
        <span className="font-mono text-xs text-ink-muted font-bold">
          STABLE DEPLOY
        </span>
      </div>

      {/* Staggered Folder Index Tabs */}
      <div className="flex items-end gap-1.5 sm:gap-2 px-1 sm:px-2">
        <button
          onClick={() => setActiveFolderTab("careeros")}
          className={`px-4 sm:px-5 py-2.5 rounded-t-xl font-minecraft text-xs font-bold transition-all cursor-pointer ${
            activeFolderTab === "careeros"
              ? "bg-[#2563EB] text-white shadow-md z-30 -mb-px border-t-2 border-x-2 border-black"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          }`}
        >
          <span>CAREEROS V2</span>
        </button>

        <button
          onClick={() => setActiveFolderTab("virtualoffice")}
          className={`px-4 sm:px-5 py-2.5 rounded-t-xl font-minecraft text-xs font-bold transition-all cursor-pointer ${
            activeFolderTab === "virtualoffice"
              ? "bg-[#0F172A] text-white shadow-md z-30 -mb-px border-t-2 border-x-2 border-black"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          }`}
        >
          <span>VIRTUALOFFICE</span>
        </button>

        <button
          onClick={() => setActiveFolderTab("metrics")}
          className={`px-4 sm:px-5 py-2.5 rounded-t-xl font-minecraft text-xs font-bold transition-all cursor-pointer ${
            activeFolderTab === "metrics"
              ? "bg-[#FEF08A] text-neutral-900 shadow-md z-30 -mb-px border-t-2 border-x-2 border-black"
              : "bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          }`}
        >
          <span>03 // RECORD</span>
        </button>
      </div>

      {/* Folder Card Body */}
      <div className="rounded-2xl rounded-tl-none border-2 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0px_#101114] relative">
        {activeFolderTab === "careeros" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#2563EB] font-bold">
                  01 //
                </span>
                <span className="font-minecraft text-xs bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
                  AI PLATFORM
                </span>
              </div>

              <h4 className="font-minecraft text-xl sm:text-2xl font-bold text-ink">
                CAREEROS V2
              </h4>

              <p className="font-sans text-sm text-ink-muted leading-relaxed">
                Agentic career copilot and candidate workflow platform.
                Integrates background automation, asynchronous job parsing, and
                responsive interaction canvases with strict deterministic state
                machines.
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                <span className="bg-[#0F172A] text-white font-minecraft text-[10px] px-2.5 py-1 rounded">
                  AGENTIC SYSTEM
                </span>
                <span className="bg-neutral-100 text-neutral-800 border border-neutral-300 font-minecraft text-[10px] px-2.5 py-1 rounded">
                  FULL-STACK MERN
                </span>
                <span className="bg-neutral-100 text-neutral-800 border border-neutral-300 font-minecraft text-[10px] px-2.5 py-1 rounded">
                  TAILWIND V4
                </span>
                <span className="bg-neutral-100 text-neutral-800 border border-neutral-300 font-minecraft text-[10px] px-2.5 py-1 rounded">
                  TYPESCRIPT
                </span>
              </div>

              <div className="pt-3">
                <Link
                  href="/work/careeros"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#2563EB] hover:underline"
                >
                  <span>Explore Architectural Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#0F172A] p-5 rounded-xl border-2 border-neutral-800 text-neutral-200">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="font-minecraft text-[10px] text-[#CEFF1A]">
                  2026 EDITION
                </span>
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Response Latency:</span>
                  <span className="text-emerald-400 font-bold">&lt; 84ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Type Coverage:</span>
                  <span className="text-white font-bold">100% Strict</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Persistence:</span>
                  <span className="text-sky-400 font-bold">AES-256-GCM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Test Safety:</span>
                  <span className="text-[#CEFF1A] font-bold">
                    192 Passing Tests
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeFolderTab === "virtualoffice" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h4 className="font-minecraft text-base sm:text-lg font-bold text-ink">
                ENTERPRISE SAAS // VIRTUALOFFICE
              </h4>
              <span className="font-mono text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded font-bold">
                PRODUCTION VERTICAL
              </span>
            </div>

            <p className="font-sans text-sm text-ink-muted leading-relaxed">
              Real-time collaborative workspaces with spatial presence, instant
              voice nodes, and persistent whiteboards designed to eliminate
              fragmented toolchains for remote teams.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                <span className="font-minecraft text-xs text-[#2563EB] block">
                  WEBSOCKETS
                </span>
                <span className="text-xs text-ink-muted font-sans">
                  Zero jitter state sync
                </span>
              </div>
              <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                <span className="font-minecraft text-xs text-ink block">
                  POSTGRESQL
                </span>
                <span className="text-xs text-ink-muted font-sans">
                  ACID event ledger
                </span>
              </div>
              <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                <span className="font-minecraft text-xs text-ink block">
                  DOCKER
                </span>
                <span className="text-xs text-ink-muted font-sans">
                  Containerized services
                </span>
              </div>
              <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
                <span className="font-minecraft text-xs text-[#2563EB] block">
                  REDIS
                </span>
                <span className="text-xs text-ink-muted font-sans">
                  Session caching
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/work/virtual-office"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#2563EB] hover:underline"
              >
                <span>Inspect VirtualOffice Specifications</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {activeFolderTab === "metrics" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-[#0c0d12] text-white rounded-xl border border-neutral-800 text-center">
                <div className="font-minecraft text-4xl sm:text-5xl font-bold text-[#CEFF1A]">
                  10+
                </div>
                <div className="font-minecraft text-xs uppercase text-neutral-300 mt-2">
                  Projects Shipped
                </div>
                <p className="text-xs text-neutral-400 mt-1 font-sans">
                  Enterprise modules, agentic copilots &amp; web portals.
                </p>
              </div>

              <div className="p-5 bg-[#0c0d12] text-white rounded-xl border border-neutral-800 text-center">
                <div className="font-minecraft text-4xl sm:text-5xl font-bold text-white">
                  3+
                </div>
                <div className="font-minecraft text-xs uppercase text-neutral-300 mt-2">
                  Years of Craft
                </div>
                <p className="text-xs text-neutral-400 mt-1 font-sans">
                  Full stack engineering across frontend &amp; distributed backend.
                </p>
              </div>

              <div className="p-5 bg-[#2563EB] text-white rounded-xl border border-blue-600 text-center">
                <div className="font-minecraft text-4xl sm:text-5xl font-bold text-[#CEFF1A]">
                  100%
                </div>
                <div className="font-minecraft text-xs uppercase text-blue-100 mt-2">
                  Commitment
                </div>
                <p className="text-xs text-blue-100 mt-1 font-sans">
                  High-agency ownership from schema design to deployment.
                </p>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-ink-muted">
              <div>
                <span className="font-bold text-ink">Kyptronix LLP:</span> Full
                Stack Developer Intern (Onsite, August 2026 – Present) ·{" "}
                <span className="font-bold text-ink">Zoblik International:</span>{" "}
                Star Performer Award
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline shrink-0"
              >
                <span>Inspect Verified Track Record</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

