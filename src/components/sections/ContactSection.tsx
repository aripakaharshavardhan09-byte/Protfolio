import { Download, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/lib/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-[72px] lg:py-[104px]"
    >
      <LayoutContainer>
        <GlassSurface strong radiusClassName="rounded-[30px]" className="p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="space-y-6">
              <SectionHeading
                id="contact-heading"
                title="Let's connect"
                description={portfolio.profile.availability}
              />

              <div className="flex flex-col gap-3 text-sm text-[var(--muted)] sm:text-base">
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="inline-flex w-fit items-center gap-2.5 break-all font-medium text-[var(--text)] transition-colors hover:text-[var(--violet)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--violet)]" aria-hidden="true" />
                  <span>{portfolio.profile.email}</span>
                </a>

                {portfolio.site.showPhone && (
                  <a
                    href={portfolio.profile.phoneHref}
                    className="inline-flex w-fit items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--violet)]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                    <span>{portfolio.profile.phone}</span>
                  </a>
                )}

                {portfolio.site.showLocation && (
                  <p className="inline-flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--subtle)]" aria-hidden="true" />
                    <span>{portfolio.profile.location}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:max-w-[420px] lg:justify-end">
              <GlassButton
                href={`mailto:${portfolio.profile.email}`}
                variant="primary"
                className="px-6 py-3"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </GlassButton>
              <GlassButton
                href={portfolio.profile.resumePath}
                download
                variant="secondary"
                className="px-6 py-3"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </GlassButton>
              <GlassButton
                href={portfolio.profile.linkedIn}
                external
                variant="secondary"
                className="px-5 py-3"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </GlassButton>
              <GlassButton
                href={portfolio.profile.github}
                external
                variant="secondary"
                className="px-5 py-3"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </GlassButton>
            </div>
          </div>
        </GlassSurface>
      </LayoutContainer>
    </section>
  );
}
