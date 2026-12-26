import { Briefcase, GraduationCap } from "lucide-react";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/lib/portfolio";

export function AboutSection() {
  const edu = portfolio.education[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-[72px] lg:py-[96px]"
    >
      <LayoutContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading id="about-heading" title="About" />
          </div>

          <div className="space-y-8 lg:col-span-7">
            <p className="text-lg leading-relaxed text-[var(--text)]/90 sm:text-xl">
              {portfolio.profile.summary}
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <GlassSurface interactive className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--violet-soft)] text-[var(--violet)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {edu.institution} · {edu.startYear}–{edu.endYear}
                </p>
              </GlassSurface>

              <GlassSurface interactive className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--teal-soft)] text-[var(--teal)]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  Availability
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {portfolio.profile.availability}
                </p>
              </GlassSurface>
            </div>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
