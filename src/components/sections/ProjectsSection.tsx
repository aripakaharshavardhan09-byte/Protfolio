"use client";

import { motion } from "motion/react";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { getFeaturedProject, getSecondaryProjects, portfolio } from "@/lib/portfolio";

export function ProjectsSection() {
  const { motionEnabled } = usePreferences();
  const featured = getFeaturedProject();
  const secondary = getSecondaryProjects();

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
            description="Applied work across AI-powered 3D systems, document intelligence, full-stack platforms, and real-time multiplayer games."
            className="mb-12"
          />
        </motion.div>

        <div className="space-y-8" style={{ perspective: "1200px" }}>
          {featured && (
            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 28, rotateX: 4, scale: 0.985 } : false}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={featured} featured />
            </motion.div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {secondary.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={motionEnabled ? { opacity: 0, y: 24, rotateX: 5, scale: 0.98 } : false}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
