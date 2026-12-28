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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <SectionBackdrop variant="projects" />
      <LayoutContainer>
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            id="projects-heading"
            title="Selected Projects"
            description="Scroll through each project card layered like an interactive showcase deck."
            className="mb-12"
          />
        </motion.div>

        {/* Scroll-based stacked project deck (opaque cards so text underneath never bleeds through!) */}
        <div className="relative space-y-8 pb-10 md:space-y-24">
          {portfolio.projects.map((project, idx) => {
            const topOffset = 88 + Math.min(idx, 4) * 14;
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
                  initial={motionEnabled ? { opacity: 0, y: 32, scale: 0.98 } : false}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[28px] bg-[var(--surface-solid)] shadow-[0_-22px_56px_rgba(5,5,8,0.88)]"
                >
                  <ProjectCard project={project} featured />
                </motion.div>
              </div>
            );
          })}
        </div>
      </LayoutContainer>
    </section>
  );
}
