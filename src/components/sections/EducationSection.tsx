import { Calendar, GraduationCap } from "lucide-react";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/lib/portfolio";

export function EducationSection() {
  const edu = portfolio.education[0];

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-[72px] lg:py-[96px]"
    >
      <LayoutContainer>
        <SectionHeading
          id="education-heading"
          title="Education"
          className="mb-10"
        />

        <GlassSurface interactive className="p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-rim-strong)] bg-[var(--violet-soft)] text-[var(--violet)]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {edu.institution}
                </h3>
                <p className="text-base font-medium text-[var(--muted)]">
                  {edu.degree}
                </p>
                <p className="text-sm text-[var(--subtle)]">{edu.semester}</p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--glass-rim-strong)] bg-[var(--elevated)] px-4 py-2 text-sm font-semibold text-[var(--text)]">
              <Calendar className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              <span>
                {edu.startYear} – {edu.endYear}
              </span>
            </span>
          </div>
        </GlassSurface>
      </LayoutContainer>
    </section>
  );
}
