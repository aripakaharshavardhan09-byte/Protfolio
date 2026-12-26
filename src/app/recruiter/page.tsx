"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";
import { PortraitAvatar } from "@/components/layout/PortraitAvatar";
import { getDeploymentStatusLabel, portfolio } from "@/lib/portfolio";

export default function RecruiterPage() {
  const edu = portfolio.education[0];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Action bar (hidden when printing) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to 3D Portfolio
        </Link>

        <div className="flex flex-wrap gap-2">
          <a
            href={portfolio.profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            View PDF
          </a>
          <a
            href={portfolio.profile.resumePath}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Page
          </button>
        </div>
      </div>

      {/* Print-friendly resume sheet */}
      <article className="print-container editorial-card space-y-8 rounded-2xl p-6 sm:p-10">
        <header className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-start">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {portfolio.profile.name}
            </h1>
            <p className="text-base font-medium text-[var(--accent-cyan)]">
              {portfolio.profile.headline}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
              {portfolio.site.showLocation && <span>{portfolio.profile.location}</span>}
              {portfolio.site.showPhone && (
                <a href={portfolio.profile.phoneHref} className="hover:underline">
                  {portfolio.profile.phone}
                </a>
              )}
              <a href={`mailto:${portfolio.profile.email}`} className="hover:underline">
                {portfolio.profile.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-4 pt-1 text-xs">
              <a
                href={portfolio.profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-cyan)] hover:underline"
              >
                LinkedIn ↗
              </a>
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-cyan)] hover:underline"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <PortraitAvatar
            sizes="96px"
            className="h-24 w-20 shrink-0 rounded-xl"
          />
        </header>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {portfolio.profile.summary}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Technical Skills
          </h2>
          <div className="space-y-2 text-sm">
            {portfolio.skills.map((group) => (
              <p key={group.category} className="text-[var(--text-secondary)]">
                <strong className="text-[var(--text)]">{group.category}:</strong>{" "}
                {group.items
                  .map((item) => (item.level ? `${item.name} (${item.level})` : item.name))
                  .join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Experience
          </h2>
          {portfolio.experience.map((exp) => (
            <div key={exp.title} className="space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-[var(--text)]">
                  {exp.title} — {exp.organization}
                </h3>
                <span className="text-xs text-[var(--text-muted)]">
                  Team {exp.team} · Dates not specified in resume
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {exp.project} · {exp.module}
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Projects
          </h2>
          <div className="space-y-4">
            {portfolio.projects.map((project) => (
              <div key={project.slug} className="space-y-1.5 border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-[var(--text)]">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">
                      {project.name} — {project.subtitle}
                    </Link>
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {getDeploymentStatusLabel(project)}
                  </span>
                </div>
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {project.stack.join(", ")}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">{project.summary}</p>
                <div className="flex flex-wrap gap-4 text-xs">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-cyan)] hover:underline"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-cyan)] hover:underline"
                    >
                      Deployed App ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Education
          </h2>
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <div>
              <p className="font-semibold text-[var(--text)]">{edu.institution}</p>
              <p className="text-[var(--text-secondary)]">{edu.degree}</p>
              <p className="text-xs text-[var(--text-muted)]">{edu.semester}</p>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {edu.startYear} – {edu.endYear}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
