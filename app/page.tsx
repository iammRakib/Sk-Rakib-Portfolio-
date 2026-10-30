import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ExperienceSnapshot } from "@/components/home/ExperienceSnapshot";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ExperienceSnapshot />
      <ContactCTA />
    </>
  );
}
