import Image from "next/image";
import { ProjectArtwork, ProjectLink } from "./Portfolio";

import type { Project } from "@/types";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-primary/15 bg-white p-4">
      <div className="aspect-[2/1] overflow-hidden rounded-lg bg-primary">
        <div className="vp-mediaInner">
          {project.cover ? (
            <Image {...project.cover} alt={project.cover.alt} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw" className="vp-cover" />
          ) : <ProjectArtwork index={index} />}
        </div>
      </div>
      {project.cover && <p className="mt-2 text-xs text-slate-600">Illustrative project rendering</p>}
      <p className="mt-4 text-sm font-semibold text-secondary">{project.industry}</p>
      <h3 className="mb-2 mt-1 text-xl font-bold tracking-tight text-primary">{project.title}</h3>
      <p className="mb-3 text-sm leading-relaxed text-slate-700">{project.summary}</p>
      <ProjectLink href={`/projects/${project.slug}`} className="mt-auto text-sm text-primary">
        View case study<span className="sr-only"> — {project.title}</span>
      </ProjectLink>
    </article>
  );
}
