"use client";

import { useState } from "react";
import {
  LayoutGrid,
  Briefcase,
  Zap,
  Layers,
  Monitor,
  ShieldCheck,
  Sparkles,
  Activity,
  Landmark,
  Home,
  Shield,
} from "lucide-react";
import { Project, ProjectCategory } from "@/lib/types";
import { FolderProjectCard } from "./FolderProjectCard";
import { cn } from "@/lib/utils";

interface WorkListProps {
  projects: Project[];
}

interface FilterCategory {
  label: string;
  category: "All" | ProjectCategory;
  count: string;
  icon: typeof LayoutGrid;
}

interface ArchiveCardItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  primaryTab: string;
  secondaryTab: string;
  chips: string[];
  align: "left" | "right";
  variant: "cyan-blue" | "deep-blue";
  annotation: {
    number: string;
    text: string[];
  };
  previewImageSrc?: string;
  previewImageAlt?: string;
  linkHref: string;
  category: ProjectCategory;
  floatingBadge: React.ReactNode;
}

const filterCategories: FilterCategory[] = [
  { label: "All Projects", category: "All", count: "07", icon: LayoutGrid },
  { label: "Enterprise SaaS", category: "Enterprise SaaS", count: "01", icon: Briefcase },
  { label: "Agentic Systems", category: "Agentic Systems", count: "01", icon: Zap },
  { label: "Full-Stack Product", category: "Full-Stack Product", count: "02", icon: Layers },
  { label: "Frontend & Design", category: "Frontend & Design", count: "02", icon: Monitor },
  { label: "Quality Assurance", category: "Quality Assurance", count: "01", icon: ShieldCheck },
];

export function WorkList({ projects: _projects }: WorkListProps) {
  void _projects;
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [isExpanded, setIsExpanded] = useState(false);

  // Metadata for the 4 primary featured reference cards
  const featuredCards: ArchiveCardItem[] = [
    {
      slug: "careeros",
      number: "01",
      title: "CareerOS v2",
      subtitle: "Agentic Career Copilot & Candidate Workflow Platform",
      primaryTab: "CareerOS v2",
      secondaryTab: "AI Platform",
      chips: ["Agentic System", "Full-Stack", "v2"],
      align: "left" as const,
      variant: "cyan-blue" as const,
      annotation: {
        number: "01",
        text: ["AI-POWERED", "CAREER PLATFORM"],
      },
      previewImageSrc: "/images/work-careeros.png",
      previewImageAlt: "CareerOS v2 Dashboard Preview",
      linkHref: "/work/careeros",
      category: "Agentic Systems",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 sm:py-2.5 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2.5 sm:gap-3 select-none -rotate-1">
          <span className="font-sans font-bold text-xs tracking-tight">2026 Edition</span>
          <div className="flex items-center gap-1.5 text-white/60">
            <span className="font-mono text-xs">@</span>
            <LayoutGrid className="w-3.5 h-3.5" />
          </div>
          <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-white/80">
            <span className="text-[10px] leading-none">↗</span>
          </div>
        </div>
      ),
    },
    {
      slug: "virtual-office",
      number: "02",
      title: "VirtualOffice",
      subtitle: "Multi-Module Enterprise SaaS Architecture",
      primaryTab: "VirtualOffice",
      secondaryTab: "Enterprise SaaS",
      chips: ["Enterprise", "Multi-Tenant", "SaaS"],
      align: "right" as const,
      variant: "deep-blue" as const,
      annotation: {
        number: "02",
        text: ["UNIFIED", "ENTERPRISE SUITE"],
      },
      previewImageSrc: "/images/work-virtual-office.png",
      previewImageAlt: "VirtualOffice Enterprise Multi-Tenant Dashboard Preview",
      linkHref: "/work/virtual-office",
      category: "Enterprise SaaS",
      floatingBadge: (
        <div className="bg-[#101216] text-white p-3 sm:p-3.5 rounded-xl border border-white/10 shadow-2xl space-y-1.5 min-w-[130px] select-none">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
            <Activity className="w-3.5 h-3.5 text-cobalt shrink-0" />
            <span>Healthcare</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
            <Landmark className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Accounting</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
            <Home className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Real Estate</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
            <Shield className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>AEC</span>
          </div>
        </div>
      ),
    },
    {
      slug: "spendwise",
      number: "03",
      title: "Kyptronix Gold",
      subtitle: "Jewellery Commerce & ERP Platform",
      primaryTab: "Kyptronix Gold",
      secondaryTab: "Commerce ERP",
      chips: ["Commerce", "ERP", "POS"],
      align: "left" as const,
      variant: "cyan-blue" as const,
      annotation: {
        number: "03",
        text: ["JEWELLERY", "COMMERCE & ERP"],
      },
      previewImageSrc: "/images/work-kyptronix-gold.png",
      previewImageAlt: "Kyptronix Gold Jewellery Commerce & ERP Platform Preview",
      linkHref: "/work/spendwise",
      category: "Full-Stack Product",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 sm:py-2.5 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2 select-none -rotate-1">
          <Layers className="w-3.5 h-3.5 text-white/80 shrink-0" />
          <span className="font-sans font-bold text-xs tracking-tight">Production Ready</span>
          <span className="w-2 h-2 rounded-full bg-[#CEFF1A] shadow-[0_0_6px_#CEFF1A] ml-0.5" />
        </div>
      ),
    },
    {
      slug: "polar-mission",
      number: "04",
      title: "Arttyz Artistry",
      subtitle: "Art Gallery & Creative Showcase",
      primaryTab: "Arttyz Artistry",
      secondaryTab: "Creative Platform",
      chips: ["UI/UX", "Animation", "Gallery"],
      align: "right" as const,
      variant: "deep-blue" as const,
      annotation: {
        number: "04",
        text: ["ART GALLERY", "& CREATIVE PLATFORM"],
      },
      previewImageSrc: "/images/work-arttyz-artistry.png",
      previewImageAlt: "Arttyz Artistry Art Gallery & Creative Showcase Preview",
      linkHref: "/work/polar-mission",
      category: "Frontend & Design",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 sm:py-2.5 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2 select-none rotate-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
          <span className="font-sans font-bold text-xs tracking-tight">Creative Showcase</span>
        </div>
      ),
    },
  ];

  // Secondary archive cards for remaining projects 05, 06, 07
  const secondaryCards: ArchiveCardItem[] = [
    {
      slug: "edufy-next",
      number: "05",
      title: "Edufy-next",
      subtitle: "Educational Platform UI/UX & Administrative Portal",
      primaryTab: "Edufy-next",
      secondaryTab: "EdTech Portal",
      chips: ["Next.js", "Full-Stack", "EdTech"],
      align: "left" as const,
      variant: "cyan-blue" as const,
      annotation: {
        number: "05",
        text: ["EDUCATIONAL", "PLATFORM SUITE"],
      },
      previewImageSrc: "/images/work-careeros.png",
      linkHref: "/work/edufy-next",
      category: "Full-Stack Product",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2 select-none">
          <Layers className="w-3.5 h-3.5 text-white/80 shrink-0" />
          <span className="font-sans font-bold text-xs tracking-tight">Active Platform</span>
        </div>
      ),
    },
    {
      slug: "school-guard",
      number: "06",
      title: "SchoolGuard",
      subtitle: "Student Visitor Kiosk & Campus Safety Suite",
      primaryTab: "SchoolGuard",
      secondaryTab: "Security QA",
      chips: ["Security", "QA Testing", "Kiosk"],
      align: "right" as const,
      variant: "deep-blue" as const,
      annotation: {
        number: "06",
        text: ["CAMPUS SAFETY", "& VISITOR QA"],
      },
      previewImageSrc: "/images/school-guard-kiosk.jpg",
      linkHref: "/work/school-guard",
      category: "Quality Assurance",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2 select-none">
          <ShieldCheck className="w-3.5 h-3.5 text-[#CEFF1A] shrink-0" />
          <span className="font-sans font-bold text-xs tracking-tight">Enterprise QA</span>
        </div>
      ),
    },
    {
      slug: "yach",
      number: "07",
      title: "YACH",
      subtitle: "Creative Agency Landing & Design Portfolio",
      primaryTab: "YACH",
      secondaryTab: "Design System",
      chips: ["React", "Design System", "Editorial"],
      align: "left" as const,
      variant: "cyan-blue" as const,
      annotation: {
        number: "07",
        text: ["CREATIVE AGENCY", "& DESIGN SYSTEM"],
      },
      previewImageSrc: "/images/work-arttyz-artistry.png",
      linkHref: "/work/yach",
      category: "Frontend & Design",
      floatingBadge: (
        <div className="bg-[#101216] text-white px-3.5 py-2 rounded-xl border border-white/10 shadow-2xl flex items-center gap-2 select-none">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 shrink-0" />
          <span className="font-sans font-bold text-xs tracking-tight">Design System</span>
        </div>
      ),
    },
  ];

  const allArchiveCards = [...featuredCards, ...secondaryCards];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* =================================================================== */}
      {/* CATEGORY FILTER ROW                                                */}
      {/* =================================================================== */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-6xl mx-auto px-2">
        {filterCategories.map((f) => {
          const Icon = f.icon;
          const isActive = selectedCategory === f.category;

          return (
            <button
              key={f.label}
              type="button"
              onClick={() => setSelectedCategory(f.category)}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full font-sans text-xs font-semibold tracking-normal transition-all select-none border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink cursor-pointer",
                isActive
                  ? "bg-[#101216] text-white border-[#101216] shadow-sm"
                  : "bg-white/90 hover:bg-white text-ink border-black/10 hover:border-black/30 shadow-2xs"
              )}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{f.label}</span>
              <span
                className={cn(
                  "font-mono text-[10.5px] px-1.5 py-0.2 rounded-full ml-0.5",
                  isActive ? "bg-white/20 text-white" : "text-ink/60"
                )}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* ALTERNATING BLUE FOLDER-STYLE PROJECT ARCHIVE                      */}
      {/* =================================================================== */}
      <div className="w-full max-w-6xl mx-auto space-y-10 sm:space-y-12 lg:space-y-14">
        {allArchiveCards.map((card, index) => {
          const isCategoryMatch =
            selectedCategory === "All" || card.category === selectedCategory;

          if (!isCategoryMatch) return null;

          // When 'All' is active, show first 4 initially; rest shown when expanded
          const isCollapsed =
            selectedCategory === "All" && !isExpanded && index >= 4;

          return (
            <div
              key={card.slug}
              className={cn(
                "transition-all duration-300",
                isCollapsed ? "hidden" : "block"
              )}
            >
              <FolderProjectCard
                index={index}
                number={card.number}
                title={card.title}
                subtitle={card.subtitle}
                primaryTab={card.primaryTab}
                secondaryTab={card.secondaryTab}
                chips={card.chips}
                align={card.align}
                variant={card.variant}
                annotation={card.annotation}
                previewImageSrc={card.previewImageSrc}
                previewImageAlt={card.previewImageAlt}
                floatingBadge={card.floatingBadge}
                linkHref={card.linkHref}
              />
            </div>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* LOAD MORE PROJECTS FOOTER BUTTON                                   */}
      {/* =================================================================== */}
      {selectedCategory === "All" && (
        <div className="w-full max-w-5xl mx-auto pt-6 pb-12 flex items-center justify-center gap-4 sm:gap-6">
          <div className="h-[1px] bg-black/15 flex-1" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/25 bg-white/70 hover:bg-white hover:border-black/50 text-ink font-sans font-bold text-xs sm:text-sm tracking-wide transition-all shadow-xs cursor-pointer select-none"
          >
            <span>{isExpanded ? "Show Less Projects ↑" : "Load More Projects ↓"}</span>
          </button>
          <div className="h-[1px] bg-black/15 flex-1" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
