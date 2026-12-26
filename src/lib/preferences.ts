export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";
export type ExperienceMode = "cinematic" | "lite" | "recruiter";

export const PREFERENCE_KEYS = {
  theme: "ahv_theme_preference",
  mode: "ahv_experience_mode",
  reducedMotion: "ahv_reduced_motion",
} as const;

export function isValidThemePreference(value: unknown): value is ThemePreference {
  return value === "dark" || value === "light" || value === "system";
}

export function isValidMode(value: unknown): value is ExperienceMode {
  return value === "cinematic" || value === "lite" || value === "recruiter";
}
