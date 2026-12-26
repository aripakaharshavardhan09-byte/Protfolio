import rawPortfolio from "@/data/portfolio.json";
import { PortfolioSchema, type PortfolioData, type ProjectData } from "@/lib/schema";

const parsed = PortfolioSchema.parse(rawPortfolio);

export const portfolio: PortfolioData = parsed;

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return portfolio.projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return portfolio.projects.map((project) => project.slug);
}

export function getFeaturedProject(): ProjectData | undefined {
  return portfolio.projects.find((p) => p.featured) ?? portfolio.projects[0];
}

export function getSecondaryProjects(): ProjectData[] {
  const featured = getFeaturedProject();
  return portfolio.projects.filter((p) => p.slug !== featured?.slug);
}

export function getSiteBaseUrl(): string | undefined {
  if (portfolio.site.canonicalUrl) return portfolio.site.canonicalUrl;
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && envUrl.startsWith("https://")) {
    return envUrl.replace(/\/+$/, "");
  }
  return undefined;
}
