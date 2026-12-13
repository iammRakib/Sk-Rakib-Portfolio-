import { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactOpportunities } from "@/components/contact/ContactOpportunities";
import { ContactMethods } from "@/components/contact/ContactMethods";
import { ContactFooterCTA } from "@/components/contact/ContactFooterCTA";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description:
    "Direct communication channels, verified social profiles, and collaboration inquiries for SK RAKIB.",
};

export default function ContactPage() {
  return (
    <div className="w-full bg-[#FBF7F6] min-h-screen pb-12 sm:pb-16 space-y-8 sm:space-y-12">
      {/* 1. Main Contact Hero with Full-Width Dark Canvas, Chrome Sculpture & Form */}
      <ContactHero />

      {/* 2. Three Opportunity Cards: Project Collaboration, Full-time, Freelance */}
      <ContactOpportunities />

      {/* 3. Other Ways to Connect: Email, Book a Call, Location */}
      <ContactMethods />

      {/* 4. Bottom CTA: LET'S WORK TOGETHER. with Lime Underline & Social Row */}
      <ContactFooterCTA />
    </div>
  );
}
