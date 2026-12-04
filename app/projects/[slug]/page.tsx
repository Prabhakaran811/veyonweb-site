import { notFound } from "next/navigation";
import CaseStudy from "@/components/projects/CaseStudy";
import { projects } from "@/data/projects";
import { projectMetadata, projectsVisible } from "@/lib/projects";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsVisible ? projects.map(({ slug }) => ({ slug })) : [];
}

async function findProject(params: CaseStudyPageProps["params"]) {
  if (!projectsVisible) notFound();

  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return project;
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const project = await findProject(params);
  return projectMetadata(`${project.title} | Case Study | VEYON`, project.summary, project.slug);
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  return <CaseStudy project={await findProject(params)} />;
}
