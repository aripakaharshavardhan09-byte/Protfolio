"use client";

import { Award, ExternalLink, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

export function CertificationsSection() {
  const { motionEnabled } = usePreferences();
  const certs = portfolio.certifications ?? [];
  const achievements = portfolio.achievements ?? [];

  if (certs.length === 0 && achievements.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <LayoutContainer>
        <SectionHeading
          id="certifications-heading"
          title="Certifications & Achievements"
          description="Verified credentials and notable milestones extracted from the active resume."
          className="mb-10"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certs.length > 0 && (
            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 18 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <GlassSurface interactive className="h-full p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--violet-soft)] text-[var(--violet)]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-[var(--text)]">
                    Certifications
                  </h3>
                </div>
                <ul className="space-y-3.5 text-sm">
                  {certs.map((cert) => (
                    <li
                      key={`${cert.title}-${cert.issuer}`}
                      className="flex flex-col gap-0.5 border-b border-[var(--glass-rim)] pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium text-[var(--text)]">{cert.title}</span>
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 text-[var(--cyan)] hover:underline"
                            aria-label={`View ${cert.title}`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      {(cert.issuer || cert.date) && (
                        <span className="font-tech text-xs text-[var(--muted)]">
                          {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </GlassSurface>
            </motion.div>
          )}

          {achievements.length > 0 && (
            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 18 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <GlassSurface interactive className="h-full p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--cyan-soft)] text-[var(--cyan)]">
                    <Trophy className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-[var(--text)]">
                    Achievements
                  </h3>
                </div>
                <ul className="space-y-3.5 text-sm">
                  {achievements.map((item) => (
                    <li
                      key={`${item.title}-${item.date}`}
                      className="flex flex-col gap-0.5 border-b border-[var(--glass-rim)] pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-[var(--text)]">{item.title}</span>
                      {item.detail && (
                        <span className="text-xs leading-relaxed text-[var(--muted)]">
                          {item.detail}
                        </span>
                      )}
                      {item.date && (
                        <span className="font-tech text-[11px] text-[var(--subtle)]">
                          {item.date}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </GlassSurface>
            </motion.div>
          )}
        </div>
      </LayoutContainer>
    </section>
  );
}
