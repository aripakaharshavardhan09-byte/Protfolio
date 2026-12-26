import { Calendar, GraduationCap } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            05 · Academic Background
          </p>
          <h2
            id="education-heading"
            className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
          >
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {portfolio.education.map((edu) => (
            <article
              key={`${edu.institution}-${edu.degree}`}
              className="editorial-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-cyan)]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                    {edu.degree}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Current level (as stated in resume):{" "}
                    <span className="text-[var(--text-secondary)]">{edu.semester}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--text)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                  {edu.startYear} – {edu.endYear}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  CGPA / ranking not provided
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
