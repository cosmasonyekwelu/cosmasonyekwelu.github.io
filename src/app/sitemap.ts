import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.canonicalUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: project.isPlaceholder ? "weekly" : "monthly",
    priority: project.isPlaceholder ? 0.6 : 0.85,
  }));

  return [
    {
      url: siteConfig.canonicalUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
