
import type { MetadataRoute } from "next";
import { servicePages } from "@/data/service-pages";
import { siteUrl } from "@/lib/seo";
import { projects } from "@/data/projects";
import { projectsPublished, projectsUrl } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl;

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: baseUrl + "/control-panels" },
    ...servicePages.map(({ slug }) => ({ url: baseUrl + "/services/" + slug })),
    ...(projectsPublished ? [
      { url: projectsUrl },
      ...projects.map(({ slug }) => ({ url: projectsUrl + "/" + slug })),
    ] : []),
  ];
}
