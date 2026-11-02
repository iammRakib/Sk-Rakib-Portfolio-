import { Hero } from "@/components/home/Hero";
import { FloatingProjectGallery } from "@/components/experience/FloatingProjectGallery";
import { TechnologyConstellation } from "@/components/experience/TechnologyConstellation";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FloatingProjectGallery />
      <TechnologyConstellation />
      <ContactCTA />
    </>
  );
}
