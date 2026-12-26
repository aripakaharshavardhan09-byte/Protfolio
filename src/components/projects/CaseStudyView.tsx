import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, TerminalSquare } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import type { ProjectData } from "@/lib/schema";

export function CaseStudyView({ project }: { project: ProjectData }) {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <LayoutContainer className="space-y-10">
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-rim)] bg-[var(--glass-bg)] px-4 py-2 text-xs font-medium text-[var(--muted)] backdrop-blur-md transition-colors hover:border-[var(--glass-rim-strong)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>
        </div>

        {/* Hero header */}
        <header className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[var(--glass-rim)] bg-[var(--cyan-soft)] px-3 py-1 font-tech text-xs font-medium text-[var(--cyan)]"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
              {project.name}
            </h1>
            <p className="font-display text-xl font-medium text-[var(--violet)]">
              {project.subtitle}
            </p>
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <GlassButton href={project.liveUrl} external variant="primary" className="px-6 py-3">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </GlassButton>
            )}
            {project.githubUrl && (
              <GlassButton href={project.githubUrl} external variant="secondary" className="px-6 py-3">
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </GlassButton>
            )}
          </div>
        </header>

        {/* Editorial cover photograph */}
        <GlassSurface strong radiusClassName="rounded-[28px]" className="overflow-hidden p-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px]">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1240px) 100vw, 1140px"
              className="object-cover"
            />
          </div>
        </GlassSurface>

        {/* Optional genuine screenshots gallery (only shown when screenshots are present) */}
        {project.screenshots.length > 0 && (
          <section aria-label="Product screenshots" className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[var(--text)]">
              Product Views
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <GlassSurface key={shot.src} className="overflow-hidden p-2">
                  <figure>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px]">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover"
                      />
                    </div>
                    {shot.caption && (
                      <figcaption className="px-2 pt-3 pb-1 text-xs text-[var(--muted)]">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                </GlassSurface>
              ))}
            </div>
          </section>
        )}

        {/* Features & Stack */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassSurface className="p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-[var(--text)]">
              Key Capabilities
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {project.features.map((feat) => (
                <li key={feat} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </GlassSurface>

          <GlassSurface className="p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-[var(--text)]">
              Technology Stack
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)]/85 px-3.5 py-1.5 text-sm font-medium text-[var(--text)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </GlassSurface>
        </div>

        {/* Simplified architecture */}
        <ArchitectureDiagram steps={project.architecture} />

        {/* SpinClean order workflow */}
        {project.orderStages && project.orderStages.length > 0 && (
          <GlassSurface className="p-6 sm:p-8">
            <h2 className="mb-5 font-display text-lg font-semibold text-[var(--text)]">
              Ten-Stage Order Tracking Workflow
            </h2>
            <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {project.orderStages.map((stage, idx) => (
                <li
                  key={stage}
                  className="rounded-2xl border border-[var(--glass-rim)] bg-[var(--elevated)]/75 px-3.5 py-3 text-sm text-[var(--text)]"
                >
                  <span className="mr-1.5 font-semibold text-[var(--violet)]">
                    {idx + 1}.
                  </span>
                  {stage}
                </li>
              ))}
            </ol>
          </GlassSurface>
        )}

        {/* Optional local setup commands */}
        {project.localSetup && project.localSetup.length > 0 && (
          <GlassSurface className="p-6 sm:p-8">
            <div className="mb-3 flex items-center gap-2">
              <TerminalSquare className="h-4 w-4 text-[var(--violet)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[var(--text)]">
                Local Setup
              </h2>
            </div>
            <pre className="overflow-x-auto rounded-2xl border border-[var(--glass-rim)] bg-[#0c0c14] p-4 text-xs leading-relaxed text-[#d9d7ff]">
              {project.localSetup.join("\n")}
            </pre>
          </GlassSurface>
        )}
      </LayoutContainer>
    </div>
  );
}
