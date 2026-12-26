import { projects } from "@/data/projects";
import { serviceGroups } from "@/data/services";
import { projectsPublished, projectsUrl } from "@/lib/projects";
import type { Project } from "@/types";
import { ProjectHero, ProjectLink } from "./Portfolio";
import { ScopeTimeline } from "./PortfolioMotion";
import ProjectEnquiry from "./ProjectEnquiry";
import ProjectGallery from "./ProjectGallery";
import ProjectProcess from "./ProjectProcess";
import { getProjectProcess } from "@/data/project-processes";


export default function CaseStudy({ project }: { project: Project }) {
  const process = getProjectProcess(project);
  const relatedServices = serviceGroups.flatMap(({ items }) => items).filter(({ href }) =>
    project.services.some((slug) => href === `/services#${slug}`),
  );
  const galleries = project.galleries?.filter(({ images }) => images.length > 0 || !projectsPublished) ?? [];
  const relatedProjects = projects.filter(({ slug }) => slug !== project.slug);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://theveyon.com/" },
      { "@type": "ListItem", position: 2, name: "Projects", item: projectsUrl },
      { "@type": "ListItem", position: 3, name: project.title, item: `${projectsUrl}/${project.slug}` },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <ProjectHero title={project.title} subtitle={project.summary} project={project} />
      <section id="project-overview" className="vp-copy">
        <div className="vp-wrap vp-copyGrid">
          <div>
            <h2 className="vp-reveal">Project overview</h2>
            <p className="vp-reveal">{project.overview}</p>
            {!projectsPublished && <p className="vp-draft">Draft for review. Delivery attribution and engineering details are pending confirmation.</p>}
          </div>
          <aside className="vp-details vp-reveal" aria-label="Project details">
            <dl>
              <div><dt>Industry</dt><dd>{project.industry}</dd></div>
              <div><dt>Delivery</dt><dd>{project.delivery}</dd></div>
            </dl>
            <h2>Related services</h2>
            <ul>
              {relatedServices.map(({ title, href }) => <li key={href}><ProjectLink href={href}>{title}</ProjectLink></li>)}
            </ul>
          </aside>
        </div>
      </section>
      {process && <ProjectProcess {...process} />}
      <section className="vp-copy vp-scope">
        <div className="vp-wrap">
          <header className="vp-sectionHeader"><h2>Engineering scope</h2></header>
          <ScopeTimeline scope={project.scope} />
        </div>
      </section>
      <section className="vp-outcome">
        <div className="vp-wrap">
          <h2 className="vp-reveal">Project outcome</h2>
          <p className="vp-reveal">{project.outcome}</p>
        </div>
      </section>
      {galleries.length > 0 && (
        <section className="vp-gallery" aria-labelledby="project-gallery">
          <div className="vp-wrap">
            <header className="vp-sectionHeader"><h2 id="project-gallery">Project gallery</h2></header>
            <div className={galleries.every(({ images }) => images.length === 0) ? "vp-gallerySlots" : undefined}>
              {galleries.map(({ label, images }) => (
                <section key={label} className="vp-galleryGroup">
                  <h3>{label}</h3>
                  {images.length > 0 ? <ProjectGallery images={images} label={label} /> : <p>Photographs pending approval.</p>}
                </section>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="vp-related">
        <div className="vp-wrap">
          <header className="vp-sectionHeader"><h2>Related projects</h2></header>
          <ul className="vp-relatedGrid">
            {relatedProjects.map(({ slug, title }) => <li key={slug}><ProjectLink href={`/projects/${slug}`}>{title}</ProjectLink></li>)}
          </ul>
          <ProjectLink href="/projects">Back to Projects</ProjectLink>
        </div>
      </section>
      <ProjectEnquiry title="Discuss a similar automation project" text="Talk with our engineering team about your requirements." />
    </article>
  );
}
