"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Brain,
  Code2,
  Database,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";
import { TechLogo } from "@/components/icons/TechIcons";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  "Programming Languages": Code2,
  "Frontend Development": Monitor,
  "Backend Development": Server,
  Databases: Database,
  "AI/ML Basics": Brain,
  "AI/ML Fundamentals": Brain,
  Tools: Wrench,
};

const NODE_COLORS = [
  "#38dfff",
  "#22b8ff",
  "#168bff",
  "#6366f1",
  "#9333ea",
  "#a855f7",
];

/**
 * Approved Reference 02: Alternating vertical central timeline.
 * ZERO rectangular category cards, ZERO boxed skill tiles.
 */
export function SkillsSection() {
  const { motionEnabled } = usePreferences();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 68%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const orbTop = useTransform(scrollYProgress, [0, 1], ["4%", "96%"]);

  if (portfolio.skills.length === 0) return null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-x-clip py-20 lg:py-28"
    >
      <LayoutContainer className="max-w-[1260px]">
        {/* Centered heading + subtitle matching Reference 02 */}
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-16 text-center sm:mb-20"
        >
          <h2
            id="skills-heading"
            className="font-heading text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold tracking-[-0.025em] text-[var(--text)]"
          >
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
            Technologies I use to build intelligent systems.
          </p>
        </motion.div>

        {/* Central alternating vertical timeline */}
        <div ref={trackRef} className="relative mx-auto max-w-[1060px] pb-4 pt-2">
          {/* Base dim spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-[2.5px] rounded-full bg-[#dce5f5]/12 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven gradient spine (Cyan -> Electric Blue -> Violet -> Purple) */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: motionEnabled ? lineScale : 1 }}
            className="absolute bottom-0 left-5 top-0 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#38dfff] via-[#168bff] to-[#a855f7] shadow-[0_0_16px_rgba(56,223,255,0.5)] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Travelling glowing energy particle tracking scroll */}
          {motionEnabled && (
            <motion.span
              aria-hidden="true"
              style={{ top: orbTop }}
              className="pointer-events-none absolute left-5 z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f8fafc] shadow-[0_0_16px_#38dfff,0_0_28px_#a855f7] md:left-1/2"
            />
          )}

          <div className="space-y-14 md:space-y-8">
            {portfolio.skills.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.category] ?? Code2;
              const isLeft = idx % 2 === 0;
              const nodeColor = NODE_COLORS[idx % NODE_COLORS.length];
              const displayCat =
                group.category === "AI/ML Basics" ? "AI / ML Basics" : group.category;

              return (
                <div
                  key={group.category}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:items-center"
                >
                  {/* Timeline center node */}
                  <motion.span
                    aria-hidden="true"
                    initial={motionEnabled ? { scale: 0.4, opacity: 0.2 } : false}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.35 }}
                    style={{
                      backgroundColor: "#f8fafc",
                      boxShadow: `0 0 0 4px ${nodeColor}55, 0 0 20px ${nodeColor}`,
                    }}
                    className="absolute left-5 top-3 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  />

                  {/* Horizontal connector line extending alternately left or right (desktop) */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: isLeft
                        ? `linear-gradient(to left, ${nodeColor}, ${nodeColor}25)`
                        : `linear-gradient(to right, ${nodeColor}, ${nodeColor}25)`,
                    }}
                    className={`pointer-events-none absolute top-1/2 hidden h-[1.5px] w-16 -translate-y-1/2 md:block ${
                      isLeft ? "right-1/2 mr-[7px]" : "left-1/2 ml-[7px]"
                    }`}
                  />

                  {/* Mobile horizontal stub */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: `${nodeColor}90` }}
                    className="pointer-events-none absolute left-5 top-[18px] h-[1.5px] w-7 md:hidden"
                  />

                  {/* Open borderless category block placed left or right */}
                  <motion.div
                    initial={
                      motionEnabled
                        ? { opacity: 0, x: isLeft ? -24 : 24, y: 12 }
                        : false
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-20 md:text-right"
                        : "md:col-start-2 md:pl-20 md:text-left"
                    }`}
                  >
                    {/* Category Icon + Heading */}
                    <div
                      className={`mb-5 inline-flex items-center gap-3 ${
                        isLeft ? "md:flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <Icon
                        className="h-7 w-7 shrink-0"
                        style={{ color: nodeColor }}
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-xl font-bold text-[var(--text)] sm:text-[23px]">
                        {displayCat}
                      </h3>
                    </div>

                    {/* Clean borderless logos with labels directly underneath */}
                    <ul
                      className={`flex flex-wrap items-start gap-x-5 gap-y-5 md:flex-nowrap ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      {group.items.map((item, sIdx) => {
                        const shortName =
                          item.name === "Large Language Models (LLMs)"
                            ? "LLMs"
                            : item.name === "Retrieval-Augmented Generation (RAG)"
                              ? "RAG"
                              : item.name;
                        const labelText = item.level
                          ? `${shortName} (${item.level})`
                          : shortName;

                        return (
                          <motion.li
                            key={item.name}
                            initial={motionEnabled ? { opacity: 0, y: 10 } : false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: 0.35,
                              delay: sIdx * 0.05,
                            }}
                            whileHover={motionEnabled ? { scale: 1.12, y: -3 } : undefined}
                            title={item.name}
                            className="group/skill flex w-[68px] shrink-0 cursor-default flex-col items-center gap-2 text-center"
                          >
                            <span className="inline-flex h-11 w-11 items-center justify-center transition-all duration-200 group-hover/skill:drop-shadow-[0_0_16px_rgba(56,223,255,0.55)]">
                              <TechLogo name={item.name} className="h-9 w-9 sm:h-10 sm:w-10" />
                            </span>
                            <span className="text-xs font-medium leading-tight text-[var(--secondary)] transition-colors group-hover/skill:text-[var(--text)]">
                              {labelText}
                            </span>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
