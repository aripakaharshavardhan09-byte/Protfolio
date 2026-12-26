import { ArrowUpRight, Building2 } from "lucide-react";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/lib/portfolio";

export function ExperienceSection() {
  const exp = portfolio.experience[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-[72px] lg:py-[96px]"
    >
      <LayoutContainer>
        <SectionHeading
          id="experience-heading"
          title="Experience"
          className="mb-12"
        />

        <GlassSurface interactive className="p-7 sm:p-9 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--glass-rim)] pb-6 sm:flex-row sm:items-start">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                {exp.title}
              </h3>
              <p className="inline-flex items-center gap-2 text-base font-medium text-[var(--violet)]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>{exp.organization}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)] px-3.5 py-1.5 text-[var(--text)]">
                Team {exp.team}
              </span>
              <span className="rounded-full border border-[var(--glass-rim)] bg-[var(--teal-soft)] px-3.5 py-1.5 text-[var(--teal)]">
                CTPO Module
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm text-[var(--muted)]">
            <span className="font-semibold text-[var(--text)]">Project:</span>{" "}
            {exp.project} · {exp.module}
          </p>

          <ul className="mt-6 space-y-3.5 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
            {exp.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--violet)]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 border-t border-[var(--glass-rim)] pt-5">
            <AnimatedLink href="/projects/student-academic-management">
              <span>View Student Academic Management case study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </AnimatedLink>
          </div>
        </GlassSurface>
      </LayoutContainer>
    </section>
  );
}
