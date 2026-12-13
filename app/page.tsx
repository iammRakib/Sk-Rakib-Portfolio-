import { Hero } from "@/components/home/Hero";
import { FloatingProjectGallery } from "@/components/experience/FloatingProjectGallery";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FloatingProjectGallery />
      <ContactCTA />
    </>
  );
}
