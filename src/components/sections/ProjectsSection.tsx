"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import {
  filterProjectsByCategory,
  getDeploymentStatusLabel,
  PROJECT_CATEGORIES,
  type ProjectCategoryFilter,
} from "@/lib/portfolio";
import type { ProjectData } from "@/lib/schema";

function ProjectIllustration({ project }: { project: ProjectData }) {
  if (project.slug === "chatbot-plus") {
    return (
      <div
        className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),transparent_60%),linear-gradient(135deg,#0c1220,#111827)] p-4"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          {["OCR", "Embed", "pgvector", "Groq"].map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className="flex h-14 w-14 flex-col items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/10 font-mono text-[10px] font-semibold text-sky-200 shadow-lg sm:h-16 sm:w-16"
                style={{ transform: `translateY(${idx % 2 === 0 ? "-6px" : "6px"})` }}
              >
                <span className="text-[9px] text-sky-400/80">0{idx + 1}</span>
                <span>{step}</span>
              </div>
              {idx < 3 && <span className="text-xs text-sky-400/60">→</span>}
            </div>
          ))}
        </div>
        <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-sky-200/70">
          Conceptual RAG illustration
        </span>
      </div>
    );
  }

  if (project.slug === "spinclean") {
    return (
      <div
        className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,0.22),transparent_60%),linear-gradient(135deg,#0a1619,#0f172a)] p-4"
        aria-hidden="true"
      >
        <div className="flex items-center gap-5">
          <div className="relative flex h-24 w-20 flex-col items-center rounded-xl border border-teal-300/35 bg-slate-200/10 p-2 shadow-xl">
            <div className="mb-2 h-3 w-full rounded bg-slate-900/70 flex items-center justify-end px-1">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
            </div>
            <div className="animate-slow-spin flex h-12 w-12 items-center justify-center rounded-full border-4 border-teal-300/50 bg-teal-500/20">
              <span className="h-4 w-4 rounded-full border-2 border-cyan-200/80 border-t-transparent" />
            </div>
          </div>
          <div className="space-y-2 text-left font-mono text-[11px]">
            <div className="rounded-md border border-teal-400/30 bg-teal-500/10 px-2.5 py-1 text-teal-200">
              Stage 4/10 · Eco-Clean
            </div>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/5 rounded-full bg-teal-400" />
            </div>
            <div className="text-[10px] text-slate-400">Simulated order tracker</div>
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-teal-200/70">
          Illustration · No real orders
        </span>
      </div>
    );
  }

  if (project.slug === "neon-rush-arena") {
    return (
      <div
        className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_60%,rgba(6,182,212,0.22),transparent_65%),linear-gradient(135deg,#07131a,#111827)] p-4"
        aria-hidden="true"
      >
        <div className="relative h-28 w-56 rounded-[50%] border-2 border-cyan-400/70 shadow-[0_0_24px_rgba(6,182,212,0.28)]">
          <div className="absolute inset-3 rounded-[50%] border border-rose-400/60 border-dashed" />
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-md border border-cyan-200/60 bg-cyan-400/90 px-3 py-1 font-mono text-[10px] font-bold text-slate-950 shadow-lg">
            3D CAR
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded bg-slate-900/90 px-2 py-0.5 font-mono text-[9px] text-cyan-200">
            QR + Socket.IO LAN
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-cyan-200/70">
          Procedural track illustration
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[radial-gradient(circle_at_25%_30%,rgba(99,102,241,0.24),transparent_60%),linear-gradient(135deg,#0d1022,#111827)] p-4"
      aria-hidden="true"
    >
      <div className="w-full max-w-[260px] space-y-2 rounded-xl border border-indigo-400/30 bg-slate-950/60 p-3 font-mono text-[10px]">
        <div className="flex items-center justify-between text-indigo-200">
          <span>CTPO · Team 08</span>
          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5">Sample</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["CSE", "AIML", "ECE"].map((branch, idx) => (
            <div key={branch} className="rounded border border-white/10 bg-white/5 p-1.5 text-center">
              <div className="text-[9px] text-slate-400">{branch}</div>
              <div className="mt-1 h-1.5 w-full rounded bg-indigo-500/20">
                <div
                  className="h-full rounded bg-indigo-400"
                  style={{ width: `${65 + idx * 12}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[9px] text-slate-400">
          <span>Marks</span>
          <span>Timetable</span>
          <span>Risk Tier</span>
        </div>
      </div>
      <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-indigo-200/70">
        Sample data · Not real records
      </span>
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategoryFilter>("All");
  const projects = filterProjectsByCategory(category);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              04 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="max-w-2xl text-sm text-[var(--text-muted)]">
              Each project includes a dedicated case study, simplified architecture diagram, and truthful source/deployment links.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="editorial-card group flex flex-col justify-between rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
            >
              <div className="space-y-4">
                <ProjectIllustration project={project} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-cyan)]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {getDeploymentStatusLabel(project)}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent-cyan)]"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                  {project.stack.slice(0, 7).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </li>
                  ))}
                  {project.stack.length > 7 && (
                    <li className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      +{project.stack.length - 7} more
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-cyan)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Deployed App</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
