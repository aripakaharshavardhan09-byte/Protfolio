import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, Info, TerminalSquare } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { RagSimulation } from "@/components/projects/RagSimulation";
import { SpinCleanSimulation } from "@/components/projects/SpinCleanSimulation";
import { NeonRushSimulation } from "@/components/projects/NeonRushSimulation";
import { AcademicDashboardSimulation } from "@/components/projects/AcademicDashboardSimulation";
import { getDeploymentStatusLabel } from "@/lib/portfolio";
import type { ProjectData } from "@/lib/schema";

export function CaseStudyView({ project }: { project: ProjectData }) {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-5 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-cyan)]"
            >
              {cat}
            </span>
          ))}
          <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
            {getDeploymentStatusLabel(project)}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {project.name}
          </h1>
          <p className="font-display text-xl text-[var(--accent-cyan)]">
            {project.subtitle}
          </p>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open Deployed App</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-cyan)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Source Code</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <span>Read README</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Truthful deployment note */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-4 text-xs leading-relaxed text-[var(--text-muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
          <div>
            <span className="font-semibold text-[var(--text-secondary)]">
              Verification status ({project.deployment.source}
              {project.deployment.checkedOn ? ` · ${project.deployment.checkedOn}` : ""}):
            </span>{" "}
            {project.deployment.note}
          </div>
        </div>
      </header>

      {/* Interactive simulation per project */}
      {project.slug === "chatbot-plus" && <RagSimulation />}
      {project.slug === "spinclean" && project.orderStages && (
        <SpinCleanSimulation stages={project.orderStages} />
      )}
      {project.slug === "neon-rush-arena" && <NeonRushSimulation />}
      {project.slug === "student-academic-management" && <AcademicDashboardSimulation />}

      {/* Simplified architecture */}
      <ArchitectureDiagram steps={project.architecture} />

      {/* Features & Stack */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="editorial-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--text)]">
            Documented Features
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
            {project.features.map((feat) => (
              <li key={feat} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="editorial-card rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--text)]">
            Technology Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--text)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Optional local setup commands (documentation only) */}
      {project.localSetup && project.localSetup.length > 0 && (
        <div className="editorial-card rounded-2xl p-6">
          <div className="mb-3 flex items-center gap-2">
            <TerminalSquare className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[var(--text)]">
              Run Locally (From Project README)
            </h2>
          </div>
          <p className="mb-3 text-xs text-[var(--text-muted)]">
            These commands belong to the separate project repository — they are shown for documentation only.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[#06070a] p-4 font-mono text-xs leading-relaxed text-cyan-200">
            {project.localSetup.join("\n")}
          </pre>
        </div>
      )}
    </div>
  );
}
