import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import IndustrialBackdrop from "@/components/ui/IndustrialBackdrop";
import { getProjectProcess } from "@/data/project-processes";
import HeroBackgroundVideo from "@/components/ui/HeroBackgroundVideo";
import "./portfolio.css";

export function ProjectLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`vp-action ${className}`}>
      {children}<ArrowUpRight aria-hidden size={19} />
    </Link>
  );
}

export function ProjectArtwork({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="vp-art" data-stage={index % 4}>
      <div className="vp-artTrack"><i /><i /><i /><i /></div>
      <div className="vp-artFrame" />
      <span className="vp-artNumber">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

export function ProjectHero({ title, subtitle, project }: {
  title: string;
  subtitle: string;
  project?: Project;
}) {
  const process = project && getProjectProcess(project);
  const video = project?.heroVideo && project.cover ? { src: project.heroVideo, poster: project.cover.src } : null;
  const lines = project ? [title] : title.split(/(?<=\.)\s+/);

  return (
    <section className={`vp-hero ${project ? "vp-caseHero" : ""} ${video ? "vp-videoHero" : ""}`}>
      {video ? <HeroBackgroundVideo {...video} /> : <IndustrialBackdrop scene="factory" preload={!project?.cover} />}
      <div className="vp-wrap">
        <nav aria-label="Breadcrumb" className="vp-crumbs">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {project && <><Link href="/projects">Projects</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{project?.title ?? "Projects"}</span>
        </nav>
        <div className="vp-heroGrid">
          <div className="vp-heroCopy">
            {project && <p className="vp-kicker vp-enter">{project.industry}</p>}
            <h1 className="vp-heroTitle">
              {lines.map((line, position) => (
                <span key={line} className="vp-titleLine" style={{ "--step": position } as CSSProperties}>{line}{position < lines.length - 1 ? " " : ""}</span>
              ))}
            </h1>
            <p className="vp-heroSummary vp-enter">{subtitle}</p>
          </div>
          {project?.cover && !video && (
            <div className="vp-heroArt">
              <Image {...project.cover} alt={project.cover.alt} preload sizes="(min-width: 1024px) 45vw, 90vw" className="vp-cover" />
            </div>
          )}
        </div>
        <a className="vp-scrollLink" href={project ? "#project-overview" : "#case-studies"}>
          <span><ArrowDown aria-hidden size={18} /></span>{project ? "Read the case study" : "Explore the case studies"}
        </a>
        {process && (
          <a href={`#${process.id}`} className="ml-4 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">Explore the 3D process</a>
        )}
        <p className="mt-3 text-xs text-white/70">{video ? "Animated project illustration" : project?.cover ? "Illustrative project rendering and industrial background" : "Illustrative industrial background"}</p>
      </div>
    </section>
  );
}

export function Showcase({ projects }: { projects: readonly Project[] }) {
  return (
    <section id="case-studies" aria-labelledby="showcase-heading" className="vp-showcase">
      <div className="vp-wrap">
        <header className="vp-sectionHeader">
          <h2 id="showcase-heading">Featured case studies</h2>
          <span aria-hidden="true">{String(projects.length).padStart(2, "0")} PROJECTS</span>
        </header>
        {projects.map((project, index) => (
          <article className="vp-feature" key={project.slug}>
            <div className="vp-featureMedia">
              <div className="vp-mediaInner">
                {project.cover ? (
                  <Image {...project.cover} alt={project.cover.alt} sizes="(min-width: 1024px) 55vw, 90vw" className="vp-cover" />
                ) : <ProjectArtwork index={index} />}
              </div>
            </div>
            <div className="vp-featureCopy">
              <p className="vp-kicker vp-reveal">{project.industry}</p>
              <h3 className="vp-reveal">{project.title}</h3>
              <p className="vp-reveal">{project.summary}</p>
              {project.cover && <p className="text-sm text-slate-600">Illustrative project rendering</p>}
              <ProjectLink href={`/projects/${project.slug}`}>View case study<span className="sr-only"> — {project.title}</span></ProjectLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
