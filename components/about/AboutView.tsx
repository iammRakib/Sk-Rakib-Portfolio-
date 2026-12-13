"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AboutHero } from "./AboutHero";
import { AboutTeamCollaboration } from "./AboutTeamCollaboration";
import { AboutServices } from "./AboutServices";
import { AboutWhoIAmCard } from "./AboutWhoIAmCard";

export function AboutView() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2600);
  };

  const handleDownloadResume = () => {
    triggerToast("Opening SK Rakib verified resume...");
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.download = "SK_RAKIB_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative w-full bg-canvas">
      {/* Floating Status Notification Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-6 z-50 bg-ink text-canvas px-4 py-3 rounded-2xl shadow-[0_12px_30px_rgba(16,17,20,0.25)] border border-canvas/15 text-xs font-mono flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3"
        >
          <CheckCircle2 className="w-4 h-4 text-lime" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Upper Sections on Clean Home Canvas (#F5F2EB) */}
      <div className="w-full bg-canvas">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8">
          {/* 1. Hero Section */}
          <AboutHero onDownloadResume={handleDownloadResume} />

          {/* 2. Team Collaboration Section */}
          <AboutTeamCollaboration />
        </div>
      </div>

      {/* 3. Services Section (Home Ink #101114) */}
      <AboutServices />

      {/* 4. Existing Footer ("Let's build something exceptional") */}
      <div className="w-full bg-canvas pt-10 sm:pt-14">
        <AboutWhoIAmCard />
      </div>
    </div>
  );
}
