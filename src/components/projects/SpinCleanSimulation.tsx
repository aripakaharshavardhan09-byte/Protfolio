"use client";

import dynamic from "next/dynamic";
import { useState, type KeyboardEvent } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { SceneFallback } from "@/components/scenes/SceneFallback";

const ProjectScene = dynamic(
  () => import("@/components/scenes/ProjectScene").then((m) => m.ProjectScene),
  {
    ssr: false,
    loading: () => <SceneFallback variant="washer" accent="#14b8a6" label="Loading 3D washer preview" />,
  },
);

export function SpinCleanSimulation({ stages }: { stages: string[] }) {
  const [index, setIndex] = useState(0);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setIndex((i) => Math.min(stages.length - 1, i + 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <div
      className="editorial-card space-y-5 rounded-2xl p-6"
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-[var(--text)]">
          Simulated 10-Stage Order Tracker
        </h2>
        <span className="rounded-full border border-teal-400/35 bg-teal-500/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal-300">
          Simulated preview · No real orders or payments
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="h-[240px] md:col-span-5 md:h-[280px]">
          <ProjectScene variant="washer" stageIndex={index} />
        </div>

        <div className="flex flex-col justify-between gap-4 md:col-span-7">
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
            <p className="font-mono text-xs text-teal-300">
              STAGE {index + 1} OF {stages.length}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
              {stages[index]}
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-teal-400 transition-all duration-300"
                style={{ width: `${((index + 1) / stages.length) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Use arrow buttons or Left/Right keyboard arrows to inspect every documented fulfillment stage.
            </p>
          </div>

          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5" aria-label="Order tracking stages">
            {stages.map((label, idx) => {
              const active = idx === index;
              const completed = idx < index;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-current={active ? "step" : undefined}
                    className={`flex w-full items-center gap-1.5 rounded-lg border px-2 py-2 text-left text-[11px] font-medium transition-colors ${
                      active
                        ? "border-teal-400 bg-teal-500/20 text-[var(--text)]"
                        : completed
                          ? "border-teal-500/30 bg-teal-500/10 text-teal-200"
                          : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-[10px] shrink-0">{idx + 1}.</span>
                    )}
                    <span className="truncate">{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous Stage
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(stages.length - 1, i + 1))}
              disabled={index === stages.length - 1}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] disabled:opacity-40"
            >
              Next Stage
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
