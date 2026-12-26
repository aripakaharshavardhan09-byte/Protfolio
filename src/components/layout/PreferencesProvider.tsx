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
  toggleTheme: () => void;
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  canRender3D: boolean;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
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
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const theme = hydrated ? (themeOverride ?? readStoredTheme()) : portfolio.site.defaultTheme;
  const mode = hydrated ? (modeOverride ?? readStoredMode()) : portfolio.site.defaultMode;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (hydrated) {
      try {
        window.localStorage.setItem(PREFERENCE_KEYS.theme, theme);
      } catch {
        // Ignore storage errors
      }
    }
  }, [theme, hydrated]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    if (hydrated) {
      try {
        window.localStorage.setItem(PREFERENCE_KEYS.mode, mode);
      } catch {
        // Ignore storage errors
      }
    }
  }, [mode, hydrated]);

  const setTheme = useCallback((next: ThemeMode) => setThemeOverride(next), []);
  const toggleTheme = useCallback(
    () =>
      setThemeOverride((prev) => {
        const current = prev ?? readStoredTheme();
        return current === "dark" ? "light" : "dark";
      }),
    [],
  );
  const setMode = useCallback((next: ExperienceMode) => setModeOverride(next), []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      mode,
      setMode,
      prefersReducedMotion,
      webglSupported,
      canRender3D: hydrated && webglSupported && mode !== "recruiter",
      assistantOpen,
      setAssistantOpen,
      terminalOpen,
      setTerminalOpen,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      mode,
      setMode,
      prefersReducedMotion,
      webglSupported,
      hydrated,
      assistantOpen,
      terminalOpen,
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
