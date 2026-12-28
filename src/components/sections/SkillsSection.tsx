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
      className="relative scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <SectionBackdrop variant="skills" />
      <LayoutContainer>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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
                  className={`rounded-full border px-3.5 py-1.5 font-tech text-xs transition-all ${
                    active
                      ? "border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--text)] shadow-[0_0_16px_rgba(139,92,246,0.22)]"
                      : "border-[var(--glass-rim)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--glass-rim-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {/* Subtle connecting network lines behind desktop grid */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-25 lg:block"
          >
            <g stroke="url(#skillLink)" strokeWidth="1" strokeDasharray="4 6">
              <line x1="160" y1="80" x2="500" y2="80" />
              <line x1="500" y1="80" x2="840" y2="80" />
              <line x1="160" y1="240" x2="500" y2="240" />
              <line x1="500" y1="240" x2="840" y2="240" />
              <line x1="160" y1="80" x2="160" y2="240" />
              <line x1="500" y1="80" x2="500" y2="240" />
              <line x1="840" y1="80" x2="840" y2="240" />
            </g>
            <defs>
              <linearGradient id="skillLink" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.category] ?? Code2;
              return (
                <motion.div
                  key={group.category}
                  layout
                  initial={motionEnabled ? { opacity: 0, y: 18 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <GlassSurface interactive className="flex h-full flex-col p-6 sm:p-7">
                    <div className="mb-5 flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-rim-strong)] bg-[var(--violet-soft)] text-[var(--violet)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-base font-semibold text-[var(--text)] sm:text-lg">
                        {group.category}
                      </h3>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)] px-3.5 py-1.5 font-tech text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--cyan)]"
                        >
                          {item.name}
                          {item.level ? (
                            <span className="ml-1.5 text-[var(--muted)]">
                              ({item.level})
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </GlassSurface>
                </motion.div>
              );
            })}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
