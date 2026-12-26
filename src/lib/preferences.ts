export type ThemeMode = "dark" | "light";
export type ExperienceMode = "cinematic" | "recruiter" | "lite";

export const PREFERENCE_KEYS = {
  theme: "harsha_portfolio_theme",
  mode: "harsha_portfolio_mode",
  reducedMotion: "harsha_portfolio_reduced_motion",
} as const;

export function isValidTheme(value: unknown): value is ThemeMode {
  return value === "dark" || value === "light";
}

export function isValidMode(value: unknown): value is ExperienceMode {
  return value === "cinematic" || value === "recruiter" || value === "lite";
}
