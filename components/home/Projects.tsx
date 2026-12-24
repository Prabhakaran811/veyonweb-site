import { ProjectLink } from "@/components/projects/Portfolio";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section aria-labelledby="featured-projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mb-9 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="featured-projects" className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">Featured Projects</h2>
        <ProjectLink href="/projects" className="text-primary">View All Projects</ProjectLink>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </section>
  );
}
