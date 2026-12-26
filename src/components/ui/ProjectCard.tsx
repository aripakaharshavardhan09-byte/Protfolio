import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassSurface } from "@/components/ui/GlassSurface";
import type { ProjectData } from "@/lib/schema";

interface ProjectCardProps {
  project: ProjectData;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const shownStack = featured ? project.stack.slice(0, 6) : project.stack.slice(0, 5);
  const extraCount = Math.max(0, project.stack.length - shownStack.length);

  if (featured) {
    return (
      <GlassSurface interactive strong radiusClassName="rounded-[28px]" className="overflow-hidden">
        <article className="grid h-full grid-cols-1 lg:grid-cols-12">
          <Link
            href={`/projects/${project.slug}`}
            className="group relative block aspect-[16/9] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            aria-label={`View ${project.name} case study`}
          >
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-9">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-[var(--glass-rim)] bg-[var(--cyan-soft)] px-3 py-1 font-tech text-[11px] font-medium text-[var(--cyan)]"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[var(--violet)]"
                  >
                    {project.name}
                  </Link>
                </h3>
                <p className="text-sm font-medium text-[var(--violet)]">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>

              <ul className="flex flex-wrap gap-2" aria-label={`${project.name} stack`}>
                {shownStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)]/80 px-3 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {tech}
                  </li>
                ))}
                {extraCount > 0 && (
                  <li className="rounded-full border border-[var(--glass-rim)] px-3 py-1 text-xs text-[var(--subtle)]">
                    +{extraCount}
                  </li>
                )}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <GlassButton href={`/projects/${project.slug}`} variant="primary" className="px-4 py-2 text-xs sm:text-sm">
                <span>View Case Study</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </GlassButton>
              {project.liveUrl && (
                <GlassButton href={project.liveUrl} external variant="secondary" className="px-4 py-2 text-xs sm:text-sm">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </GlassButton>
              )}
              {project.githubUrl && (
                <GlassButton href={project.githubUrl} external variant="ghost" className="px-3.5 py-2 text-xs sm:text-sm">
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </GlassButton>
              )}
            </div>
          </div>
        </article>
      </GlassSurface>
    );
  }

  return (
    <GlassSurface interactive radiusClassName="rounded-[26px]" className="flex h-full flex-col">
      <article className="flex h-full flex-col">
        <Link
          href={`/projects/${project.slug}`}
          className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-[var(--glass-rim)]"
          aria-label={`View ${project.name} case study`}
        >
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
          <div className="space-y-3.5">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[var(--violet)]"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="text-sm font-medium text-[var(--violet)]">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {project.summary}
            </p>

            <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} stack`}>
              {shownStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)]/80 px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                >
                  {tech}
                </li>
              ))}
              {extraCount > 0 && (
                <li className="rounded-full border border-[var(--glass-rim)] px-2.5 py-1 text-xs text-[var(--subtle)]">
                  +{extraCount}
                </li>
              )}
            </ul>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--glass-rim)] pt-4">
            <GlassButton href={`/projects/${project.slug}`} variant="primary" className="px-4 py-2 text-xs sm:text-sm">
              <span>View Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </GlassButton>
            {project.liveUrl && (
              <GlassButton href={project.liveUrl} external variant="secondary" className="px-4 py-2 text-xs sm:text-sm">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </GlassButton>
            )}
            {project.githubUrl && (
              <GlassButton href={project.githubUrl} external variant="ghost" className="px-3.5 py-2 text-xs sm:text-sm">
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </GlassButton>
            )}
          </div>
        </div>
      </article>
    </GlassSurface>
  );
}
