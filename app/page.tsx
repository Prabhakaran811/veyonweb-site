import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/Projects";
import { projectsVisible } from "@/lib/projects";
import WhyVeyon from "@/components/home/WhyVeyon";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import CTA from "@/components/home/CTA";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <>
      <Hero showProjects={projectsVisible} />
      <WhyVeyon />
      <Services />
      <Stats />
      <Industries />
      <SectionDivider />
      {projectsVisible && <FeaturedProjects />}
      <CTA />
    </>
  );
}