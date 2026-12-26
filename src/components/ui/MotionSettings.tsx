"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Moon, SlidersHorizontal, Sun } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import type { ExperienceMode, ThemePreference } from "@/lib/preferences";

const THEMES: Array<{ value: ThemePreference; label: string; icon: typeof Moon }> = [
  { value: "dark", label: "Dark", icon: Moon },
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "Auto", icon: Monitor },
];

const MODES: Array<{ value: ExperienceMode; label: string; desc: string }> = [
  { value: "cinematic", label: "Cinematic", desc: "Full 3D scene & parallax" },
  { value: "lite", label: "Low Perf", desc: "Static atmospheric fallback" },
  { value: "recruiter", label: "Recruiter", desc: "Minimal clean presentation" },
];

export function MotionSettings() {
  const {
    themePreference,
    setThemePreference,
    mode,
    setMode,
    reducedMotionOverride,
    setReducedMotionOverride,
  } = usePreferences();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Display settings"
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--glass-rim)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--glass-rim-strong)] hover:text-[var(--text)]"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">Display</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Display preferences"
          className="glass-panel absolute right-0 top-12 z-50 w-64 rounded-2xl p-4 shadow-2xl"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="font-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Theme
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  const active = themePreference === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setThemePreference(t.value)}
                      aria-pressed={active}
                      className={`inline-flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-medium transition-colors ${
                        active
                          ? "border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--text)]"
                          : "border-[var(--glass-rim)] text-[var(--muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Visual Mode
              </p>
              <div className="space-y-1.5">
                {MODES.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setMode(m.value)}
                    aria-pressed={mode === m.value}
                    className={`flex w-full flex-col items-start rounded-xl border px-3 py-2 text-left transition-colors ${
                      mode === m.value
                        ? "border-[var(--violet)] bg-[var(--violet-soft)]"
                        : "border-[var(--glass-rim)] hover:border-[var(--glass-rim-strong)]"
                    }`}
                  >
                    <span className="text-xs font-semibold text-[var(--text)]">
                      {m.label}
                    </span>
                    <span className="text-[11px] text-[var(--muted)]">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-[var(--glass-rim)] pt-3 text-xs text-[var(--text)]">
              <span>Reduce motion</span>
              <input
                type="checkbox"
                checked={reducedMotionOverride}
                onChange={(e) => setReducedMotionOverride(e.target.checked)}
                className="h-4 w-4 accent-[var(--violet)]"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
