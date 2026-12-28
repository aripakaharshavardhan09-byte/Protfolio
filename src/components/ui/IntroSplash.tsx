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

type IntroPhase =
  | "idle"
  | "logo-animating"
  | "name-revealing"
  | "ready"
  | "entering"
  | "completed";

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
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [webglReady, setWebglReady] = useState(true);
  const timersRef = useRef<number[]>([]);
  const phaseRef = useRef<IntroPhase>("idle");

  const setIntroPhase = useCallback((next: IntroPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const enterPortfolio = useCallback(() => {
    // STRICT GATE: Only allow entering when phase === "ready" (logo + name fully complete!)
    if (phaseRef.current !== "ready") return;
    clearAllTimers();
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Ignore storage restrictions
    }
    setIntroPhase("entering");
    const t = window.setTimeout(() => {
      setIntroPhase("completed");
      document.body.style.overflow = "";
    }, 680);
    timersRef.current.push(t);
  }, [setIntroPhase]);

  const forceDismissKeyboard = useCallback(() => {
    if (phaseRef.current === "entering" || phaseRef.current === "completed" || phaseRef.current === "idle") {
      return;
    }
    clearAllTimers();
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Ignore storage restrictions
    }
    setIntroPhase("entering");
    const t = window.setTimeout(() => {
      setIntroPhase("completed");
      document.body.style.overflow = "";
    }, 620);
    timersRef.current.push(t);
  }, [setIntroPhase]);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    setWebglReady(detectWebGL());
    setIntroPhase("logo-animating");
    document.body.style.overflow = "hidden";

    // Stage 2 -> Name revealing starts after AHV logo completes (~1.85s)
    const nameTimer = window.setTimeout(() => {
      setIntroPhase("name-revealing");
    }, 1850);

    // Stage 3 -> Ready ONLY after BOTH logo + full name animations finish (~3.05s)
    const readyTimer = window.setTimeout(() => {
      setIntroPhase("ready");
    }, 3050);

    // Stage 4 -> Auto-enter cleanly after 1.5s hold in "ready" state (~4.55s total)
    const autoTimer = window.setTimeout(() => {
      enterPortfolio();
    }, 4550);

    timersRef.current.push(nameTimer, readyTimer, autoTimer);
  }, [setIntroPhase, enterPortfolio]);

  useEffect(() => {
    let initTimer: number | undefined;

    if (pathname === "/" && phaseRef.current === "idle") {
      let shouldSkip = false;
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          shouldSkip = true;
        } else if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "true") {
          shouldSkip = true;
        }
      } catch {
        // Proceed with intro
      }
      if (!shouldSkip) {
        initTimer = window.setTimeout(launchSequence, 0);
      } else {
        initTimer = window.setTimeout(() => setIntroPhase("completed"), 0);
      }
    }

    const onOpenIntro = () => {
      if (phaseRef.current === "logo-animating" || phaseRef.current === "name-revealing" || phaseRef.current === "ready" || phaseRef.current === "entering") {
        return;
      }
      launchSequence();
    };
    window.addEventListener(OPEN_INTRO_EVENT, onOpenIntro);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") forceDismissKeyboard();
      if ((e.key === "Enter" || e.key === " ") && phaseRef.current === "ready") {
        e.preventDefault();
        enterPortfolio();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener(OPEN_INTRO_EVENT, onOpenIntro);
      window.removeEventListener("keydown", onKeyDown);
      if (initTimer) window.clearTimeout(initTimer);
    };
  }, [pathname, launchSequence, enterPortfolio, forceDismissKeyboard, setIntroPhase]);

  useEffect(() => {
    return () => {
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, []);

  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";
  const displayName =
    initials.toUpperCase() === "AHV"
      ? "ARIPAKA HARSHAVARDHAN"
      : portfolio.profile.name.toUpperCase();
  const visible =
    phase === "logo-animating" ||
    phase === "name-revealing" ||
    phase === "ready" ||
    phase === "entering";
  const exiting = phase === "entering";
  const isReady = phase === "ready";
  const use3dWebGL = webglReady && initials.toUpperCase() === "AHV";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          data-intro-phase={phase}
          aria-label={
            isReady
              ? `${initials} Opening Introduction — ready, click or tap anywhere to enter`
              : `${initials} Opening Introduction — animating`
          }
          onClick={enterPortfolio}
          initial={{ opacity: 1 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.06 : 1,
            filter: exiting ? "blur(6px)" : "blur(0px)",
          }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#050508] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] text-[#f8fafc] [-webkit-tap-highlight-color:transparent] ${
            isReady ? "cursor-pointer" : "cursor-default"
          }`}
        >
          {/* Real 3D Extruded Diamond-Cut AHV + Liquid-Metal GLSL Ribbons + Prisms */}
          {webglReady && <IntroScene exiting={exiting} show3dLogo={use3dWebGL} />}

          {/* Volumetric obsidian-violet-cyan studio backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[135px] sm:h-[560px] sm:w-[560px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(16,16,24,0.2) 50%, rgba(34,211,238,0.16) 76%, transparent 100%)",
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
                          <span
                            aria-hidden="true"
                            className="obsidian-3d-extrude pointer-events-none block select-none translate-y-[1.5px]"
                          >
                            {char}
                          </span>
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

            {/* Thin cyan-violet energy line indicating READY state (no button, no subtitle) */}
            <div
              aria-hidden="true"
              className="relative h-[2px] w-44 overflow-hidden rounded-full bg-white/10 sm:w-80"
            >
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: isReady || exiting ? 1 : 0,
                  opacity: isReady || exiting ? 1 : 0,
                }}
                transition={{
                  duration: isReady ? 1.48 : 0.25,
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
