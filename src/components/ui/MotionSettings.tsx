"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, SlidersHorizontal, Sun } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import type { ExperienceMode } from "@/lib/preferences";

const MODES: Array<{ value: ExperienceMode; label: string; desc: string }> = [
  { value: "cinematic", label: "Cinematic", desc: "3D sculpture & smooth motion" },
  { value: "recruiter", label: "Recruiter", desc: "Straightforward, no 3D" },
  { value: "lite", label: "Lite", desc: "Minimal effects & static bg" },
];

export function MotionSettings() {
  const {
    theme,
    setTheme,
    mode,
    setMode,
    reducedMotionOverride,
    setReducedMotionOverride,
  } = usePreferences();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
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
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--glass-rim)] bg-[var(--glass-bg)] px-3 text-xs font-medium text-[var(--muted)] backdrop-blur-md transition-colors hover:border-[var(--glass-rim-strong)] hover:text-[var(--text)]"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">Display</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Display preferences"
          className="liquid-glass-strong absolute right-0 top-12 z-50 w-64 rounded-2xl p-4 shadow-2xl"
        >
          <div className="space-y-4">
            {/* Theme */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--text)]">Theme</p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  aria-pressed={theme === "dark"}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    theme === "dark"
                      ? "border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--text)]"
                      : "border-[var(--glass-rim)] text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  aria-pressed={theme === "light"}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    theme === "light"
                      ? "border-[var(--violet)] bg-[var(--violet-soft)] text-[var(--text)]"
                      : "border-[var(--glass-rim)] text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light
                </button>
              </div>
            </div>

            {/* Experience Mode */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--text)]">Mode</p>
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

            {/* Reduced motion toggle */}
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
