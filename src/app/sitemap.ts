import type { MetadataRoute } from "next";
import { getAllProjectSlugs, getSiteBaseUrl } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl() ?? "https://example.com";
  const routes = [
    "",
    "/recruiter",
    ...getAllProjectSlugs().map((slug) => `/projects/${slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
