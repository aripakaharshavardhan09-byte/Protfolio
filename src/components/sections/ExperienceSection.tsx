"use client";

import { useRef } from "react";
import { ArrowUpRight, Building2, Calendar, GraduationCap } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

export function ExperienceSection() {
  const { motionEnabled } = usePreferences();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const exp = portfolio.experience[0];
  const edu = portfolio.education[0];

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative overflow-x-clip py-20 lg:py-28">
      <SectionBackdrop variant="experience" />
      <LayoutContainer>
        <SectionHeading
          id="experience-heading"
          title="Experience & Education"
          description="Hands-on development internship and academic foundation in AI & Machine Learning."
          className="mb-12"
        />

        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          {/* Base dim spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-[var(--glass-rim)] sm:left-4"
          />
          {/* Scroll-driven glowing gradient spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: motionEnabled ? lineScale : 1 }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#8b5cf6] via-[#3b82f6] to-[#22d3ee] shadow-[0_0_12px_rgba(139,92,246,0.6)] sm:left-4"
          />

          <div className="space-y-10">
            {/* Experience node */}
            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 22 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[27px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[var(--violet)] bg-[var(--bg)] shadow-[0_0_12px_rgba(139,92,246,0.8)] sm:-left-[39px]"
              />
              <GlassSurface interactive className="p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--glass-rim)] pb-5 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-2xl font-bold text-[var(--text)]">
                      {exp.title}
                    </h3>
                    <p className="inline-flex items-center gap-2 text-base font-medium text-[var(--violet)]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      <span>{exp.organization}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-tech text-xs">
                    <span className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)] px-3 py-1 text-[var(--text)]">
                      Team {exp.team}
                    </span>
                    <span className="rounded-full border border-[var(--glass-rim)] bg-[var(--cyan-soft)] px-3 py-1 text-[var(--cyan)]">
                      CTPO Module
                    </span>
                  </div>
                </div>

                <p className="mt-5 font-tech text-xs text-[var(--muted)]">
                  Project: {exp.project} · {exp.module}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cyan)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[var(--glass-rim)] pt-4">
                  <AnimatedLink href="/projects/student-academic-management">
                    <span>View Student Academic Management case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </AnimatedLink>
                </div>
              </GlassSurface>
            </motion.div>

            {/* Education anchor node */}
            <motion.div
              id="education"
              initial={motionEnabled ? { opacity: 0, y: 22 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative scroll-mt-28"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[27px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[var(--cyan)] bg-[var(--bg)] shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:-left-[39px]"
              />
              <GlassSurface interactive className="p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-rim-strong)] bg-[var(--cyan-soft)] text-[var(--cyan)]">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-heading text-xl font-bold text-[var(--text)] sm:text-2xl">
                        {edu.institution}
                      </h3>
                      <p className="text-base font-medium text-[var(--muted)]">
                        {edu.degree}
                      </p>
                      <p className="font-tech text-xs text-[var(--subtle)]">
                        {edu.semester}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--glass-rim-strong)] bg-[var(--elevated)] px-4 py-2 font-tech text-xs font-semibold text-[var(--text)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--cyan)]" aria-hidden="true" />
                    <span>
                      {edu.startYear} – {edu.endYear}
                    </span>
                  </span>
                </div>
              </GlassSurface>
            </motion.div>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
