import type { Metadata } from "next";

export const projectsPublished: boolean = false;
export const projectsVisible = projectsPublished || process.env.NODE_ENV === "development" || process.env.VEYON_PROJECTS_PREVIEW === "1";

export const projectsUrl = "https://theveyon.com/projects";

export function projectMetadata(title: string, description: string, slug?: string): Metadata {
  const url = slug ? `${projectsUrl}/${slug}` : projectsUrl;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "VEYON Automation & IIoT", type: "website" },
    robots: projectsPublished ? undefined : { index: false, follow: false },
  };
}
