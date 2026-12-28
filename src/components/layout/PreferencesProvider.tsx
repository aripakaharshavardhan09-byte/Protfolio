"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { ExperienceMode, ResolvedTheme, ThemePreference } from "@/lib/preferences";

interface PreferencesContextValue {
  themePreference: ThemePreference;
  theme: ResolvedTheme;
  mode: ExperienceMode;
  prefersReducedMotion: boolean;
  motionEnabled: boolean;
  webglSupported: boolean;
  canRender3D: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const noopSubscribe = () => () => {};
const getHydratedSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

function subscribeReducedMotion(cb: () => void) {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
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

  // V6: Always dark obsidian theme + interactive animations enabled automatically,
  // while silently honoring OS prefers-reduced-motion accessibility preference.
  const theme: ResolvedTheme = "dark";
  const mode: ExperienceMode = "cinematic";
  const motionEnabled = !prefersReducedMotion;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
    document.documentElement.dataset.reducedMotion = String(prefersReducedMotion);
  }, [prefersReducedMotion]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      themePreference: "dark",
      theme,
      mode,
      prefersReducedMotion,
      motionEnabled,
      webglSupported,
      canRender3D: hydrated && webglSupported && motionEnabled,
    }),
    [prefersReducedMotion, motionEnabled, webglSupported, hydrated],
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
