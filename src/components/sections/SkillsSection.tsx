"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Brain,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Wrench,
} from "lucide-react";
import { TechLogo } from "@/components/icons/TechIcons";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  "Programming Languages": Code2,
  "Frontend Development": LayoutTemplate,
  "Backend Development": Server,
  Databases: Database,
  "AI/ML Basics": Brain,
  "AI/ML Fundamentals": Brain,
  Tools: Wrench,
};

export function SkillsSection() {
  const { motionEnabled } = usePreferences();
  const [filter, setFilter] = useState("All");

  if (portfolio.skills.length === 0) return null;

  const filterLabels = [
    "All",
    ...portfolio.skills.map((s) => s.shortLabel ?? s.category),
  ];

  const visibleGroups =
    filter === "All"
      ? portfolio.skills
      : portfolio.skills.filter((s) => (s.shortLabel ?? s.category) === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-x-clip py-20 lg:py-24"
    >
      <SectionBackdrop variant="skills" />
      <LayoutContainer>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="skills-heading"
            title="Technical Skills"
            description="Verified technologies across AI/ML, full-stack engineering, databases, and developer tooling."
          />

          <div
            role="group"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-2"
          >
            {filterLabels.map((label) => {
              const active = filter === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setFilter(label)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-1.5 font-tech text-xs font-medium transition-all ${
                    active
                      ? "border-[var(--cyan)] bg-gradient-to-r from-[#8b5cf6]/25 to-[#22d3ee]/20 text-[var(--text)] shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                      : "border-[var(--glass-rim)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--glass-rim-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Code2;
            return (
              <motion.div
                key={group.category}
                layout
                initial={motionEnabled ? { opacity: 0, y: 26, scale: 0.96 } : false}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassSurface
                  interactive
                  radiusClassName="rounded-[28px]"
                  className="group/card relative flex h-full flex-col border-[var(--glass-rim)] p-7 transition-all duration-300 hover:border-[#22d3ee]/45 hover:shadow-[0_18px_48px_-14px_rgba(139,92,246,0.34)] sm:p-8"
                >
                  {/* Decorative glowing corner accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-[#8b5cf6]/22 to-[#22d3ee]/16 blur-2xl transition-opacity duration-500 group-hover/card:opacity-100"
                  />

                  <div className="relative mb-6 flex items-center gap-4 border-b border-[var(--glass-rim)] pb-4">
                    <motion.span
                      animate={motionEnabled ? { y: [0, -3, 0] } : undefined}
                      transition={{
                        duration: 3.4 + (idx % 3) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8b5cf6]/40 bg-gradient-to-br from-[#8b5cf6]/20 to-[#22d3ee]/10 text-[var(--cyan)] shadow-[0_0_20px_rgba(139,92,246,0.22)]"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[var(--subtle)]">
                        0{idx + 1} · Stack
                      </p>
                      <h3 className="font-heading text-lg font-semibold text-[var(--text)]">
                        {group.category}
                      </h3>
                    </div>
                  </div>

                  {/* Larger animated logo tiles aligned cleanly in balanced responsive grid */}
                  <ul className="relative grid grid-cols-2 gap-3 sm:grid-cols-2">
                    {group.items.map((item, sIdx) => (
                      <motion.li
                        key={item.name}
                        whileHover={motionEnabled ? { scale: 1.06, y: -4 } : undefined}
                        whileTap={motionEnabled ? { scale: 0.94, rotate: -3 } : undefined}
                        transition={{ type: "spring", stiffness: 420, damping: 20 }}
                        className="group/skill flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border border-[var(--glass-rim)] bg-[var(--elevated)]/85 px-3 py-4 text-center transition-colors duration-200 hover:border-[#22d3ee]/60 hover:bg-[#14172b]/90 hover:shadow-[0_0_22px_rgba(34,211,238,0.22)]"
                      >
                        <motion.span
                          animate={
                            motionEnabled
                              ? { rotate: [0, 3, -3, 0], y: [0, -2, 0] }
                              : undefined
                          }
                          transition={{
                            duration: 4.5 + (sIdx % 3) * 0.7,
                            delay: sIdx * 0.25,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[var(--bg)]/85 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover/skill:scale-110"
                        >
                          <TechLogo name={item.name} className="h-7 w-7" />
                        </motion.span>
                        <div className="space-y-0.5">
                          <span className="block font-tech text-xs font-semibold leading-tight text-[var(--text)]">
                            {item.name}
                          </span>
                          {item.level ? (
                            <span className="block font-tech text-[10px] text-[var(--cyan)]">
                              {item.level}
                            </span>
                          ) : null}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </GlassSurface>
              </motion.div>
            );
          })}
        </div>
      </LayoutContainer>
    </section>
  );
}
