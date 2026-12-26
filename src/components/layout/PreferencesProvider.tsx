"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  isValidMode,
  isValidTheme,
  PREFERENCE_KEYS,
  type ExperienceMode,
  type ThemeMode,
} from "@/lib/preferences";
import { portfolio } from "@/lib/portfolio";

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  prefersReducedMotion: boolean;
  reducedMotionOverride: boolean;
  setReducedMotionOverride: (value: boolean) => void;
  motionEnabled: boolean;
  webglSupported: boolean;
  canRender3D: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const noopSubscribe = () => () => {};
const getHydratedSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let cachedWebGL: boolean | null = null;
function getWebGLSnapshot(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    cachedWebGL = Boolean(gl);
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return portfolio.site.defaultTheme;
  try {
    const val = window.localStorage.getItem(PREFERENCE_KEYS.theme);
    return isValidTheme(val) ? val : portfolio.site.defaultTheme;
  } catch {
    return portfolio.site.defaultTheme;
  }
}

function readStoredMode(): ExperienceMode {
  if (typeof window === "undefined") return portfolio.site.defaultMode;
  try {
    const val = window.localStorage.getItem(PREFERENCE_KEYS.mode);
    return isValidMode(val) ? val : portfolio.site.defaultMode;
  } catch {
    return portfolio.site.defaultMode;
  }
}

function readStoredReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PREFERENCE_KEYS.reducedMotion) === "true";
  } catch {
    return false;
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    getHydratedSnapshot,
    getHydratedServerSnapshot,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    getWebGLSnapshot,
    () => false,
  );

  const [themeOverride, setThemeOverride] = useState<ThemeMode | null>(null);
  const [modeOverride, setModeOverride] = useState<ExperienceMode | null>(null);
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);

  const theme = hydrated ? (themeOverride ?? readStoredTheme()) : portfolio.site.defaultTheme;
  const mode = hydrated ? (modeOverride ?? readStoredMode()) : portfolio.site.defaultMode;
  const reducedMotionOverride = hydrated
    ? (motionOverride ?? readStoredReducedMotion())
    : false;

  const isReduced = prefersReducedMotion || reducedMotionOverride;
  const motionEnabled = !isReduced && mode !== "lite" && mode !== "recruiter";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (hydrated) {
      try {
        window.localStorage.setItem(PREFERENCE_KEYS.theme, theme);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [theme, hydrated]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    if (hydrated) {
      try {
        window.localStorage.setItem(PREFERENCE_KEYS.mode, mode);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [mode, hydrated]);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(isReduced);
    if (hydrated) {
      try {
        window.localStorage.setItem(
          PREFERENCE_KEYS.reducedMotion,
          String(reducedMotionOverride),
        );
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [isReduced, reducedMotionOverride, hydrated]);

  const setTheme = useCallback((next: ThemeMode) => setThemeOverride(next), []);
  const setMode = useCallback((next: ExperienceMode) => setModeOverride(next), []);
  const setReducedMotionOverride = useCallback(
    (next: boolean) => setMotionOverride(next),
    [],
  );

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      prefersReducedMotion,
      reducedMotionOverride,
      setReducedMotionOverride,
      motionEnabled,
      webglSupported,
      canRender3D: hydrated && webglSupported && mode === "cinematic" && !isReduced,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      prefersReducedMotion,
      reducedMotionOverride,
      setReducedMotionOverride,
      motionEnabled,
      webglSupported,
      hydrated,
      isReduced,
    ],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
