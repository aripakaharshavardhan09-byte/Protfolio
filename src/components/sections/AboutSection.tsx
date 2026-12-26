import Link from "next/link";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { PortraitAvatar } from "@/components/layout/PortraitAvatar";
import { portfolio } from "@/lib/portfolio";

export function AboutSection() {
  const edu = portfolio.education[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            01 · Profile
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
          >
            About
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Portrait card */}
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <PortraitAvatar
              sizes="(max-width: 1024px) 320px, 360px"
              className="aspect-[3/4] w-full max-w-[320px] rounded-2xl shadow-2xl"
            />
            <div className="text-sm text-[var(--text-muted)]">
              <p className="font-display font-semibold text-[var(--text)]">
                {portfolio.profile.name}
              </p>
              {portfolio.site.showLocation && (
                <p className="mt-1 inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  {portfolio.profile.location}
                </p>
              )}
            </div>
          </div>

          {/* Editorial summary & highlights */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
              {portfolio.profile.summary}
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="editorial-card rounded-2xl p-6">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-cyan)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  Education
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                  {edu.degree}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {edu.institution} · {edu.startYear}–{edu.endYear}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {edu.semester} (per resume)
                </p>
              </div>

              <div className="editorial-card rounded-2xl p-6">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-cyan)]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  Availability
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {portfolio.profile.availability}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                  <Link
                    href="#contact"
                    className="text-[var(--accent-cyan)] hover:underline"
                  >
                    Get in touch →
                  </Link>
                  <Link
                    href="/recruiter"
                    className="text-[var(--text-secondary)] hover:text-[var(--text)] hover:underline"
                  >
                    Recruiter summary →
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-5 text-sm leading-relaxed text-[var(--text-muted)]">
              Focus areas documented across projects:{" "}
              <span className="text-[var(--text-secondary)]">
                AI document intelligence (RAG, OCR, pgvector), full-stack web
                applications (React, Next.js, Express.js, MongoDB/PostgreSQL),
                and real-time 3D interactive games (Three.js, Socket.IO).
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
