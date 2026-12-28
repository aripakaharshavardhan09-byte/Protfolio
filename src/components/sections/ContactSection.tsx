"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { GlassButton } from "@/components/ui/GlassButton";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

/**
 * Clean, creative Let's Connect showcase — Send Message form box removed as requested.
 * Glow-bordered contact tiles + centered liquid-fill action buttons.
 */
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
      className="relative scroll-mt-24 overflow-x-clip pb-16 pt-14 sm:pb-20 sm:pt-18 lg:pb-24 lg:pt-22"
    >
      <SectionBackdrop variant="contact" />
      <LayoutContainer className="max-w-[1220px] lg:pl-20 xl:pl-24">
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 24 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glow-box-border relative overflow-hidden rounded-[30px] px-6 py-10 text-center sm:px-10 sm:py-14 lg:px-14 lg:py-16"
        >
          {/* Soft internal aurora sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full blur-[95px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(50,229,255,0.22), rgba(22,139,255,0.18), rgba(171,77,255,0.24))",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2
              id="contact-heading"
              className="font-heading text-[clamp(2.5rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
            >
              Let&apos;s <span className="gradient-accent-text">Connect</span>
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--secondary)] sm:text-lg">
              Open to collaborating on AI/ML solutions, full-stack applications, 3D digital twins, and real-time web systems.
            </p>

            {/* Perfectly aligned 3-column glow-border info cards */}
            <div className="mt-10 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
              {/* Email Card */}
              <div className="glow-box-border flex flex-col items-center justify-between gap-3 rounded-2xl px-5 py-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#32e5ff]/35 bg-[#32e5ff]/10 text-[#32e5ff]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1 min-w-0 w-full">
                  <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--subtle)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${portfolio.profile.email}`}
                    className="block truncate text-sm font-medium text-white transition-colors hover:text-[#32e5ff]"
                    title={portfolio.profile.email}
                  >
                    {portfolio.profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-liquid inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#32e5ff]/40 bg-[#080d1e]/90 px-3.5 py-1 font-tech text-[11px] font-medium text-[var(--secondary)] transition-colors hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              {portfolio.site.showPhone && portfolio.profile.phone && (
                <a
                  href={portfolio.profile.phoneHref}
                  className="glow-box-border group flex flex-col items-center justify-center gap-3 rounded-2xl px-5 py-6 transition-transform hover:-translate-y-0.5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#168bff]/40 bg-[#168bff]/12 text-[#168bff] transition-transform group-hover:scale-110">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--subtle)]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-white transition-colors group-hover:text-[#32e5ff]">
                      {portfolio.profile.phone}
                    </p>
                  </div>
                </a>
              )}

              {/* Location Card */}
              {portfolio.site.showLocation && portfolio.profile.location && (
                <div className="glow-box-border flex flex-col items-center justify-center gap-3 rounded-2xl px-5 py-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#ab4dff]/40 bg-[#ab4dff]/12 text-[#ab4dff]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[var(--subtle)]">
                      Location
                    </p>
                    <p className="text-sm font-medium leading-snug text-white">
                      {portfolio.profile.location}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Aligned creative liquid-fill button row */}
            <div className="mt-9 flex w-full flex-wrap items-center justify-center gap-3 sm:gap-4">
              <GlassButton
                href={`mailto:${portfolio.profile.email}`}
                variant="primary"
                className="min-w-[155px] px-6 py-3"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </GlassButton>
              {portfolio.profile.resumePath && (
                <GlassButton
                  href={portfolio.profile.resumePath}
                  download
                  variant="secondary"
                  className="min-w-[175px] px-6 py-3"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </GlassButton>
              )}
              {portfolio.profile.github && (
                <GlassButton
                  href={portfolio.profile.github}
                  external
                  variant="secondary"
                  className="min-w-[140px] px-6 py-3"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </GlassButton>
              )}
              {portfolio.profile.linkedIn && (
                <GlassButton
                  href={portfolio.profile.linkedIn}
                  external
                  variant="secondary"
                  className="min-w-[145px] px-6 py-3"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </GlassButton>
              )}
            </div>
          </div>
        </motion.div>
      </LayoutContainer>
    </section>
  );
}
