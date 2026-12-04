import { notFound } from "next/navigation";
import { ProjectHero, Showcase } from "@/components/projects/Portfolio";
import { PortfolioStats } from "@/components/projects/PortfolioMotion";
import ProjectEnquiry from "@/components/projects/ProjectEnquiry";
import { portfolio, projects } from "@/data/projects";
import { projectMetadata, projectsPublished, projectsVisible } from "@/lib/projects";

export function generateMetadata() {
  if (!projectsVisible) notFound();

  return projectMetadata("Projects & Case Studies | Industrial Automation | VEYON", portfolio.description);
}

export default function ProjectsPage() {
  if (!projectsVisible) notFound();

  return (
    <>
      <ProjectHero title={portfolio.heading} subtitle={portfolio.description} />
      <PortfolioStats statistics={projects.map(({ statistic }) => statistic)} published={projectsPublished} />
      <Showcase projects={projects} />
      <ProjectEnquiry title={portfolio.closingHeading} text={portfolio.closingText} />
    </>
  );
}
