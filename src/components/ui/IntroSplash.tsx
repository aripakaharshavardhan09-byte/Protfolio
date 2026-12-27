"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AhvLogoMark } from "@/components/ui/AhvLogoMark";
import { portfolio } from "@/lib/portfolio";

const IntroScene = dynamic(
  () => import("@/components/scenes/IntroScene").then((m) => m.IntroScene),
  { ssr: false },
);

const INTRO_SESSION_KEY = "ahv_intro_seen";
export const OPEN_INTRO_EVENT = "ahv:open-intro";

function detectWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [showEnergyLine, setShowEnergyLine] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const timersRef = useRef<number[]>([]);
  const exitingRef = useRef(false);

  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";
  const displayName =
    initials.toUpperCase() === "AHV"
      ? "ARIPAKA HARSHAVARDHAN"
      : portfolio.profile.name.toUpperCase();

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const dismiss = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    clearAllTimers();
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Ignore storage restrictions
    }
    setExiting(true);
    const t = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      setShowEnergyLine(false);
      exitingRef.current = false;
      document.body.style.overflow = "";
    }, 680);
    timersRef.current.push(t);
  }, []);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    exitingRef.current = false;
    setWebglReady(detectWebGL());
    setExiting(false);
    setShowEnergyLine(false);
    setVisible(true);
    document.body.style.overflow = "hidden";

    // 3.0s -> Cinematic cyan-violet energy line beneath completed sculpted name
    const lineTimer = window.setTimeout(() => {
      setShowEnergyLine(true);
    }, 3000);

    // 4.5s -> Automatically enter homepage after 1.5s hold
    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 4500);

    timersRef.current.push(lineTimer, autoTimer);
  }, [dismiss]);

  useEffect(() => {
    let initTimer: number | undefined;

    if (pathname === "/") {
      let shouldSkip = false;
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          shouldSkip = true;
        } else if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "true") {
          shouldSkip = true;
        }
      } catch {
        // Proceed with opening
      }
      if (!shouldSkip) {
        initTimer = window.setTimeout(launchSequence, 0);
      }
    }

    const onOpenIntro = () => launchSequence();
    window.addEventListener(OPEN_INTRO_EVENT, onOpenIntro);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener(OPEN_INTRO_EVENT, onOpenIntro);
      window.removeEventListener("keydown", onKeyDown);
      if (initTimer) window.clearTimeout(initTimer);
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, [pathname, launchSequence, dismiss]);

  const use3dWebGL = webglReady && initials.toUpperCase() === "AHV";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${initials} Opening Introduction — click or tap anywhere to enter`}
          onClick={dismiss}
          initial={{ opacity: 1 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.06 : 1,
            filter: exiting ? "blur(6px)" : "blur(0px)",
          }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex h-[100dvh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#050508] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] text-[#f8fafc] [-webkit-tap-highlight-color:transparent]"
        >
          {/* Obsidian Chrome WebGL Architectural Scene + Real 3D Extruded AHV Sculpture */}
          {webglReady && <IntroScene exiting={exiting} show3dLogo={use3dWebGL} />}

          {/* Volumetric obsidian-violet-cyan studio backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[135px] sm:h-[560px] sm:w-[560px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(16,16,24,0.18) 50%, rgba(34,211,238,0.14) 76%, transparent 100%)",
            }}
          />

          {/* WebGL fallback SVG monogram */}
          {!use3dWebGL && (
            <div className="relative z-10 mb-6 flex justify-center">
              <AhvLogoMark
                variant="3d"
                tone="dark"
                initials={initials}
                label={initials}
                className="h-20 w-auto drop-shadow-[0_0_28px_rgba(139,92,246,0.52)] sm:h-28"
              />
            </div>
          )}

          {/* Sculpted Michroma 3D Extruded Typography anchored cleanly beneath AHV */}
          <div
            className={`relative z-10 flex w-full max-w-6xl flex-col items-center gap-5 text-center ${
              use3dWebGL ? "mt-[150px] sm:mt-[205px]" : "mt-2"
            }`}
          >
            {/* 2.2s -> 3.0s Metallic Michroma Name Reveal */}
            <div
              className="relative overflow-hidden px-2 py-2"
              style={{ perspective: "960px" }}
            >
              <p
                aria-label={displayName}
                className="font-michroma flex flex-wrap justify-center gap-x-[0.55em] gap-y-1 text-[clamp(0.9rem,2.55vw,1.95rem)] uppercase tracking-[0.12em] sm:tracking-[0.22em]"
              >
                {displayName.split(" ").map((word, wIdx) => (
                  <span
                    key={`${word}-${wIdx}`}
                    className="inline-flex whitespace-nowrap"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {word.split("").map((char, cIdx) => {
                      const globalIdx = wIdx * 8 + cIdx;
                      const isSecond = wIdx > 0;
                      const progress = isSecond ? cIdx / Math.max(word.length - 1, 1) : 0;
                      const frontClass = !isSecond
                        ? "obsidian-letter-platinum"
                        : progress > 0.54
                          ? "obsidian-letter-cyan"
                          : "obsidian-letter-violet";
                      return (
                        <motion.span
                          key={`${char}-${wIdx}-${cIdx}`}
                          className="relative inline-block"
                          initial={{ y: "80%", z: -110, opacity: 0, rotateX: -54 }}
                          animate={{ y: "0%", z: 0, opacity: 1, rotateX: 0 }}
                          transition={{
                            delay: 1.9 + globalIdx * 0.026,
                            duration: 0.44,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {/* Dark titanium 3D extrusion sidewall layer */}
                          <span
                            aria-hidden="true"
                            className="obsidian-3d-extrude pointer-events-none block select-none translate-y-[1.5px]"
                          >
                            {char}
                          </span>
                          {/* Reflective platinum / violet / cyan bevelled front face */}
                          <span className={`absolute inset-0 block ${frontClass}`}>
                            {char}
                          </span>
                        </motion.span>
                      );
                    })}
                  </span>
                ))}
              </p>

              {/* Moving metallic studio reflection across individual letters */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-135%" }}
                animate={{ x: "155%" }}
                transition={{ delay: 2.7, duration: 0.95, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </div>

            {/* 3.0s -> 4.5s Thin animated cyan-violet energy line (NO button, NO subtitle) */}
            <div
              aria-hidden="true"
              className="relative h-[2px] w-44 overflow-hidden rounded-full bg-white/10 sm:w-80"
            >
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: showEnergyLine ? 1 : 0,
                  opacity: showEnergyLine ? 1 : 0,
                }}
                transition={{
                  duration: showEnergyLine ? 1.48 : 0.25,
                  ease: "linear",
                }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#8b5cf6] via-[#cbd5e1] to-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.85)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
