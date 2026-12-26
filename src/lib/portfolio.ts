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

export const PROJECT_CATEGORIES = [
  "All",
  "AI/ML",
  "Full Stack",
  "3D/Real-Time",
  "Education",
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

export function filterProjectsByCategory(
  category: ProjectCategoryFilter,
): ProjectData[] {
  if (category === "All") return portfolio.projects;
  return portfolio.projects.filter((project) =>
    project.categories.includes(category),
  );
}

export function getProjectsUsingTech(techName: string): ProjectData[] {
  const needle = techName.toLowerCase().replace(/\.js$/i, "");
  return portfolio.projects.filter((project) =>
    project.stack.some((item) => {
      const normalized = item.toLowerCase().replace(/\.js$/i, "");
      return (
        normalized === needle ||
        (needle.includes("rag") &&
          (normalized.includes("pgvector") || project.summary.toLowerCase().includes("rag"))) ||
        (needle.includes("llm") &&
          (normalized.includes("groq") || project.summary.toLowerCase().includes("rag"))) ||
        (needle === "neon db" && normalized.includes("neon")) ||
        (needle === "react" && normalized === "react")
      );
    }),
  );
}

export function getUniqueSkills(): Array<{
  name: string;
  level?: string;
  categories: string[];
  usedIn: string[];
}> {
  const map = new Map<
    string,
    { name: string; level?: string; categories: Set<string>; usedIn: Set<string> }
  >();

  for (const group of portfolio.skills) {
    for (const item of group.items) {
      const key = item.name.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.categories.add(group.category);
        if (item.level && !existing.level) existing.level = item.level;
      } else {
        const usedIn = new Set(getProjectsUsingTech(item.name).map((p) => p.name));
        map.set(key, {
          name: item.name,
          level: item.level,
          categories: new Set([group.category]),
          usedIn,
        });
      }
    }
  }

  for (const extra of portfolio.additionalProjectTech ?? []) {
    const key = extra.name.toLowerCase();
    const project = getProjectBySlug(extra.projectSlug);
    const existing = map.get(key);
    if (existing) {
      if (project) existing.usedIn.add(project.name);
    } else {
      map.set(key, {
        name: extra.name,
        categories: new Set(["Project-Specific Technologies"]),
        usedIn: new Set(project ? [project.name] : []),
      });
    }
  }

  return Array.from(map.values()).map((entry) => ({
    name: entry.name,
    level: entry.level,
    categories: Array.from(entry.categories),
    usedIn: Array.from(entry.usedIn),
  }));
}

export function getDeploymentStatusLabel(project: ProjectData): string {
  switch (project.deployment.status) {
    case "verified-live":
      return "Live deployment verified";
    case "login-page-verified":
      return "Live login page verified";
    case "local-lan-documented":
      return "Local / LAN setup documented";
    case "not-listed":
      return "Source available · No public URL listed";
    case "not-provided":
      return "Case study only · No public URL supplied";
    case "unverified":
      return "Availability not verified";
  }
}

export function getSiteBaseUrl(): string | undefined {
  if (portfolio.site.canonicalUrl) return portfolio.site.canonicalUrl;
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && envUrl.startsWith("https://")) {
    return envUrl.replace(/\/+$/, "");
  }
  return undefined;
}
