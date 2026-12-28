"use client";

import { motion } from "motion/react";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

export function ProjectsSection() {
  const { motionEnabled } = usePreferences();

  if (portfolio.projects.length === 0) return null;

  const total = portfolio.projects.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip pb-10 pt-20 lg:pb-14 lg:pt-24"
    >
      <SectionBackdrop variant="projects" />
      <LayoutContainer>
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <SectionHeading
            id="projects-heading"
            title="PROJECTS"
            description="Interactive stacked deck across AI 3D systems, RAG intelligence, full-stack platforms, and real-time multiplayer games."
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/10 px-4 py-1.5 font-tech text-xs font-medium text-[#22d3ee]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#22d3ee]" aria-hidden="true" />
            {String(total).padStart(2, "0")} Featured Builds
          </span>
        </motion.div>

        {/* Scroll-driven glowing opaque stacked deck */}
        <div className="relative space-y-10 pb-2 md:space-y-16">
          {portfolio.projects.map((project, idx) => {
            const topOffset = 84 + Math.min(idx, 4) * 14;
            const indexLabel = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

            return (
              <div
                key={project.slug}
                data-stacked-card={project.slug}
                style={{
                  top: `${topOffset}px`,
                  zIndex: idx + 1,
                }}
                className="md:sticky"
              >
                <motion.div
                  initial={motionEnabled ? { opacity: 0, y: 36, scale: 0.96 } : false}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group/deck relative rounded-[30px] bg-gradient-to-br from-[#8b5cf6]/40 via-[#101018] to-[#22d3ee]/35 p-[1.5px] shadow-[0_-24px_60px_rgba(5,5,8,0.9),0_20px_56px_-18px_rgba(139,92,246,0.28)] transition-shadow duration-300 hover:shadow-[0_-24px_60px_rgba(5,5,8,0.9),0_26px_70px_-14px_rgba(34,211,238,0.34)]"
                >
                  {/* Deck index pill floating cleanly top-left */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 left-6 z-20 rounded-full border border-[#22d3ee]/45 bg-[#050508] px-3 py-0.5 font-tech text-[10px] font-semibold tracking-[0.18em] text-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.28)]"
                  >
                    {indexLabel}
                  </span>

                  <div className="overflow-hidden rounded-[29px] bg-[var(--surface-solid)]">
                    <ProjectCard project={project} featured />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </LayoutContainer>
    </section>
  );
}
