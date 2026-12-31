import AboutMe from "@/components/home/AboutMe";
import ContactCTA from "@/components/home/ContactCTA";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Hero from "@/components/home/Hero";
import ProfessionalHighlights from "@/components/home/ProfessionalHighlights";
import TechnicalToolkit from "@/components/home/TechnicalToolkit";
import Hr from "@/components/layout/Hr";

export default function Home() {
  return (
    <>
      <Hero />
      <ProfessionalHighlights />
      <AboutMe />
      <TechnicalToolkit />
      <FeaturedProjects />
      <ContactCTA />
    </>
  );
}
