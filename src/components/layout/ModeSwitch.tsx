"use client";

import { Monitor, Moon, Sparkles, Sun, Zap } from "lucide-react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import type { ExperienceMode } from "@/lib/preferences";

const MODE_OPTIONS: Array<{
  value: ExperienceMode;
  label: string;
  title: string;
  icon: typeof Sparkles;
}> = [
  {
    value: "cinematic",
    label: "3D",
    title: "Cinematic mode — interactive 3D and smooth motion",
    icon: Sparkles,
  },
  {
    value: "recruiter",
    label: "Recruiter",
    title: "Recruiter mode — clean semantic layout without heavy 3D",
    icon: Monitor,
  },
  {
    value: "performance",
    label: "Lite",
    title: "Performance mode — reduced effects and capped pixel ratio",
    icon: Zap,
  },
];

export function ModeSwitch({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme, mode, setMode } = usePreferences();

  return (
    <div className="flex items-center gap-2">
      <div
        role="group"
        aria-label="Experience mode"
        className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
      >
        {MODE_OPTIONS.map((option) => {
          const Icon = option.icon;
          const active = mode === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setMode(option.value)}
              title={option.title}
              aria-pressed={active}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {!compact && <span>{option.label}</span>}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light recruiter theme" : "Switch to dark cinematic theme"}
        title={theme === "dark" ? "Switch to light recruiter theme" : "Switch to dark cinematic theme"}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
      >
        {theme === "dark" ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
