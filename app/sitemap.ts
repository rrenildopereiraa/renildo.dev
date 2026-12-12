import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects.ts";
import { site } from "@/site.config.ts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const newest = projects[0];
  const latest = newest ? new Date(newest.createdAt) : new Date();

  return [
    {
      url: site.url,
      lastModified: latest,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/project`,
      lastModified: latest,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projects.map((project) => ({
      url: `${site.url}/project/${project.slug}`,
      lastModified: new Date(project.createdAt),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
