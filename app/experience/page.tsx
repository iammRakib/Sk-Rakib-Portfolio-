import type { Metadata } from "next";
import { ExperienceComposition } from "@/components/experience/ExperienceComposition";

export const metadata: Metadata = {
  title: "Experience — SK RAKIB",
  description:
    "Professional software engineering trajectory, verified internship accomplishments at Kyptronix LLP and Zoblik International, Star Performer Award, and enterprise technical stack of SK RAKIB.",
};

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen bg-[#F5F2EB] overflow-x-clip">
      {/* Subtle Architectural Paper Grid Pattern matching Reference */}
      <div
        className="fixed inset-0 pointer-events-none opacity-70 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16, 17, 20, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 17, 20, 0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        <ExperienceComposition />
      </div>
    </div>
  );
}
