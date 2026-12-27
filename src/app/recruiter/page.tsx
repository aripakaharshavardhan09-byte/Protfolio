"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { Portrait } from "@/components/ui/Portrait";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { portfolio } from "@/lib/portfolio";

export default function RecruiterPage() {
  const edu = portfolio.education[0];

  return (
    <div className="py-10 sm:py-14">
      <LayoutContainer className="max-w-4xl">
        {/* Action bar (hidden when printing) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-rim)] bg-[var(--glass-bg)] px-4 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap gap-2">
            <a
              href={portfolio.profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-rim-strong)] bg-[var(--glass-bg)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View PDF
            </a>
            <a
              href={portfolio.profile.resumePath}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-rim-strong)] px-4 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--text)]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>
          </div>
        </div>

        {/* Clean printable resume card */}
        <GlassSurface strong className="print-container space-y-8 p-7 sm:p-10">
          <header className="flex flex-col justify-between gap-6 border-b border-[var(--glass-rim)] pb-6 sm:flex-row sm:items-start">
            <div className="space-y-2">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                {portfolio.profile.name}
              </h1>
              <p className="text-base font-medium text-[var(--violet)]">
                {portfolio.profile.headline}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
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
                  className="text-[var(--violet)] hover:underline"
                >
                  LinkedIn
                </a>
                <a
                  href={portfolio.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--violet)] hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>

            <Portrait sizes="96px" className="h-24 w-20 shrink-0 rounded-2xl" />
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              {portfolio.profile.summary}
            </p>
          </section>

          {portfolio.skills.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Technical Skills
            </h2>
            <div className="space-y-2 text-sm">
              {portfolio.skills.map((group) => (
                <p key={group.category} className="text-[var(--muted)]">
                  <strong className="text-[var(--text)]">{group.category}:</strong>{" "}
                  {group.items
                    .map((item) => (item.level ? `${item.name} (${item.level})` : item.name))
                    .join(", ")}
                </p>
              ))}
            </div>
          </section>
          )}

          {portfolio.experience.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Experience
            </h2>
            {portfolio.experience.map((exp) => (
              <div key={exp.title} className="space-y-2">
                <h3 className="font-semibold text-[var(--text)]">
                  {exp.title} — {exp.organization}
                </h3>
                <p className="text-xs text-[var(--subtle)]">
                  {[exp.project, exp.team ? `Team ${exp.team}` : "", exp.module]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--muted)]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          )}

          {portfolio.projects.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Projects
            </h2>
            <div className="space-y-4">
              {portfolio.projects.map((project) => (
                <div
                  key={project.slug}
                  className="space-y-1.5 border-b border-[var(--glass-rim)] pb-4 last:border-b-0 last:pb-0"
                >
                  <h3 className="font-semibold text-[var(--text)]">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">
                      {project.name} — {project.subtitle}
                    </Link>
                  </h3>
                  <p className="text-xs text-[var(--subtle)]">
                    {project.stack.join(", ")}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{project.summary}</p>
                  <div className="flex flex-wrap gap-4 text-xs">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--violet)] hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--violet)] hover:underline"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
          )}

          {edu && (
          <section className="space-y-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Education
            </h2>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <div>
                <p className="font-semibold text-[var(--text)]">{edu.institution}</p>
                <p className="text-[var(--muted)]">{edu.degree}</p>
                {edu.semester && <p className="text-xs text-[var(--subtle)]">{edu.semester}</p>}
              </div>
              <span className="text-xs font-medium text-[var(--subtle)]">
                {edu.startYear} – {edu.endYear}
              </span>
            </div>
          </section>
          )}

          {(portfolio.certifications?.length ?? 0) > 0 && (
          <section className="space-y-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--violet)]">
              Certifications
            </h2>
            <ul className="space-y-1.5 text-sm text-[var(--muted)]">
              {portfolio.certifications.map((cert) => (
                <li key={cert.title}>
                  <strong className="text-[var(--text)]">{cert.title}</strong>
                  {cert.issuer ? ` — ${cert.issuer}` : ""}
                  {cert.date ? ` (${cert.date})` : ""}
                </li>
              ))}
            </ul>
          </section>
          )}
        </GlassSurface>
      </LayoutContainer>
    </div>
  );
}
