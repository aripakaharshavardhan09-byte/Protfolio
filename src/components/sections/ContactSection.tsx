"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

export function ContactSection() {
  const { motionEnabled } = usePreferences();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip py-16 pb-10 sm:py-20 sm:pb-12 lg:py-24 lg:pb-14"
    >
      <SectionBackdrop variant="contact" />
      <LayoutContainer>
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <GlassSurface strong radiusClassName="rounded-[26px] sm:rounded-[30px]" className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
              <div className="min-w-0 space-y-5">
                <SectionHeading
                  id="contact-heading"
                  title="Let's connect"
                  description={portfolio.profile.availability || undefined}
                />

                <div className="flex flex-col gap-3 text-sm text-[var(--muted)] sm:text-base">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${portfolio.profile.email}`}
                      className="inline-flex min-w-0 max-w-full items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--cyan)]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[var(--violet)]" aria-hidden="true" />
                      <span className="break-all sm:break-normal">{portfolio.profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)] px-2.5 py-1 font-tech text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--text)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--cyan)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {portfolio.site.showPhone && portfolio.profile.phone && (
                    <a
                      href={portfolio.profile.phoneHref}
                      className="inline-flex w-fit items-center gap-2.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--cyan)]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[var(--cyan)]" aria-hidden="true" />
                      <span>{portfolio.profile.phone}</span>
                    </a>
                  )}

                  {portfolio.site.showLocation && portfolio.profile.location && (
                    <p className="inline-flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--subtle)]" aria-hidden="true" />
                      <span>{portfolio.profile.location}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2 lg:w-auto lg:min-w-[380px]">
                <GlassButton
                  href={`mailto:${portfolio.profile.email}`}
                  variant="primary"
                  className="w-full justify-center px-5 py-3"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </GlassButton>
                {portfolio.profile.resumePath && (
                  <GlassButton
                    href={portfolio.profile.resumePath}
                    download
                    variant="secondary"
                    className="w-full justify-center px-5 py-3"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </GlassButton>
                )}
                {portfolio.profile.linkedIn && (
                  <GlassButton
                    href={portfolio.profile.linkedIn}
                    external
                    variant="secondary"
                    className="w-full justify-center px-5 py-3"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </GlassButton>
                )}
                {portfolio.profile.github && (
                  <GlassButton
                    href={portfolio.profile.github}
                    external
                    variant="secondary"
                    className="w-full justify-center px-5 py-3"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </GlassButton>
                )}
              </div>
            </div>
          </GlassSurface>
        </motion.div>
      </LayoutContainer>
    </section>
  );
}
