import type { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const projectsPublished: boolean = true;
export const projectsVisible = projectsPublished || process.env.NODE_ENV === "development" || process.env.VEYON_PROJECTS_PREVIEW === "1";

export const projectsUrl = siteUrl + "/projects";

export function projectMetadata(title: string, description: string, slug?: string): Metadata {
  const url = slug ? `${projectsUrl}/${slug}` : projectsUrl;

  return {
    ...pageMetadata(url, title, description),
    robots: projectsPublished ? undefined : { index: false, follow: false },
  };
}
