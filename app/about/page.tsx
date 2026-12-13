import { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "Product-minded full-stack developer who turns complex ideas into useful, scalable digital products with clean architecture and meticulous attention to typography.",
};

export default function AboutPage() {
  return <AboutView />;
}
