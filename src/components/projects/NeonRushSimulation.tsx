"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Gauge, Pause, Play, RotateCcw, ArrowLeft, ArrowRight, X } from "lucide-react";
import { SceneFallback } from "@/components/scenes/SceneFallback";

const ProjectScene = dynamic(
  () => import("@/components/scenes/ProjectScene").then((m) => m.ProjectScene),
  {
    ssr: false,
    loading: () => <SceneFallback variant="car" accent="#06b6d4" label="Loading 3D car simulation" />,
  },
);

export function NeonRushSimulation() {
  const [driveMode, setDriveMode] = useState(false);
  const [paused, setPaused] = useState(false);
  const [steer, setSteer] = useState(0); // -1 inner, 0 middle, 1 outer
  const [speed, setSpeed] = useState(0.55);

  useEffect(() => {
    if (!driveMode) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDriveMode(false);
        return;
      }
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        event.preventDefault();
        setSteer((s) => Math.max(-1, s - 1));
      } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        event.preventDefault();
        setSteer((s) => Math.min(1, s + 1));
      } else if (event.key === "ArrowUp" || event.key.toLowerCase() === "w") {
        event.preventDefault();
        setSpeed((v) => Math.min(1.5, Number((v + 0.25).toFixed(2))));
      } else if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") {
        event.preventDefault();
        setSpeed((v) => Math.max(0.2, Number((v - 0.25).toFixed(2))));
      } else if (event.key === " ") {
        event.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [driveMode]);

  const reset = () => {
    setSteer(0);
    setSpeed(0.55);
    setPaused(false);
  };

  return (
    <div className="editorial-card space-y-5 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[var(--text)]">
            Portfolio Simulation — Low-Poly Track Preview
          </h2>
        </div>
        <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
          Single-player simulation · Not the LAN multiplayer build
        </span>
      </div>

      <div className="h-[280px] w-full sm:h-[340px]">
        <ProjectScene variant="car" steer={steer} speed={speed} paused={paused} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSteer((s) => Math.max(-1, s - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-cyan-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Inner Lane
          </button>
          <button
            type="button"
            onClick={() => setSteer((s) => Math.min(1, s + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-cyan-400"
          >
            Outer Lane
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text)]"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDriveMode((d) => !d)}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            driveMode
              ? "bg-rose-500/20 text-rose-200 border border-rose-400/40"
              : "bg-cyan-500 text-slate-950"
          }`}
        >
          {driveMode ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Exit Keyboard Mode (Esc)
            </>
          ) : (
            <span>Enable Keyboard Controls</span>
          )}
        </button>
      </div>

      <p className="text-xs text-[var(--text-muted)]">
        Lane: <span className="font-mono text-[var(--text-secondary)]">{steer < 0 ? "Inner" : steer > 0 ? "Outer" : "Center"}</span>
        {" · "}
        Speed factor: <span className="font-mono text-[var(--text-secondary)]">{speed.toFixed(2)}x</span>
        {driveMode && " · Use W/S or Up/Down for speed, A/D or Left/Right for lane, Space to pause, Esc to exit."}
      </p>
    </div>
  );
}
