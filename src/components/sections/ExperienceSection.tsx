import Link from "next/link";
import { ArrowUpRight, Building2, Layers, Users } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            03 · Internship
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
          >
            Experience
          </h2>
        </div>

        <div className="relative space-y-6 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
          {portfolio.experience.map((item) => (
            <article
              key={`${item.organization}-${item.title}`}
              className="editorial-card relative rounded-2xl p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg)] sm:-left-[39px]"
              />

              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-[var(--accent-cyan)]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>{item.organization}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[var(--text-secondary)]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Team {item.team}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[var(--text-muted)]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    CTPO Module
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-sm text-[var(--text-muted)]">
                <p>
                  <span className="font-semibold text-[var(--text-secondary)]">Project:</span>{" "}
                  {item.project}
                </p>
                <p>
                  <span className="font-semibold text-[var(--text-secondary)]">Module:</span>{" "}
                  {item.module}
                </p>
                <p className="text-xs italic">
                  Tenure dates are not specified in the supplied resume.
                </p>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-[var(--border)]">
                <Link
                  href="/projects/student-academic-management"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-cyan)] hover:underline"
                >
                  <span>View Student Academic Management case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
