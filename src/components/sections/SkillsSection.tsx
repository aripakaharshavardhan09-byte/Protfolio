"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { LayoutGrid } from "lucide-react";
import { SceneFallback } from "@/components/scenes/SceneFallback";
import { getProjectsUsingTech, portfolio } from "@/lib/portfolio";

const SkillsOrbit = dynamic(
  () => import("@/components/scenes/SkillsOrbit").then((m) => m.SkillsOrbit),
  {
    ssr: false,
    loading: () => (
      <SceneFallback label="Loading interactive skill universe" variant="skills" />
    ),
  },
);

export function SkillsSection() {
  const categories = useMemo(
    () => portfolio.skills.map((group) => group.category),
    [],
  );
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);
  const [showAllText, setShowAllText] = useState(false);

  const activeGroup = useMemo(
    () => portfolio.skills.find((g) => g.category === activeCategory) ?? portfolio.skills[0],
    [activeCategory],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              02 · Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
            >
              Skills Universe
            </h2>
            <p className="max-w-xl text-sm text-[var(--text-muted)]">
              Grouped directly from the resume and project documentation. No self-assigned percentages.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllText((v) => !v)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showAllText ? "Interactive View" : "All Categories Text View"}</span>
          </button>
        </div>

        {showAllText ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.skills.map((group) => (
              <div key={group.category} className="editorial-card rounded-2xl p-5">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={`${group.category}-${item.name}`}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm text-[var(--text)]"
                    >
                      {item.name}
                      {item.level ? (
                        <span className="ml-1.5 text-xs text-[var(--text-muted)]">
                          ({item.level})
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Orbit canvas */}
            <div className="h-[300px] sm:h-[360px] lg:col-span-5 lg:h-[420px]">
              <SkillsOrbit
                categories={categories}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
              />
            </div>

            {/* Keyboard-accessible tabs + selected skills */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div
                role="tablist"
                aria-label="Skill categories"
                className="flex flex-wrap gap-2"
              >
                {categories.map((category) => {
                  const active = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                aria-label={activeGroup.category}
                className="editorial-card flex flex-col gap-5 rounded-2xl p-6"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                    {activeGroup.category}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Factual project references are shown where documented in the resume.
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeGroup.items.map((item) => {
                    const usedIn = getProjectsUsingTech(item.name);
                    return (
                      <li
                        key={item.name}
                        className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-[var(--text)]">
                            {item.name}
                          </span>
                          {item.level && (
                            <span className="rounded-full border border-[var(--border-strong)] px-2 py-0.5 text-[10px] font-mono uppercase text-[var(--text-muted)]">
                              {item.level}
                            </span>
                          )}
                        </div>
                        {usedIn.length > 0 && (
                          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                            Used in: {usedIn.map((p) => p.name).join(", ")}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Additional resume-documented project tech */}
              {portfolio.additionalProjectTech && portfolio.additionalProjectTech.length > 0 && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/40 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Additional Project-Specific Technologies Documented
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {portfolio.additionalProjectTech.map((tech) => (
                      <span
                        key={tech.name}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
