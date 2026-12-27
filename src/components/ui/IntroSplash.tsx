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
  // Exact requested opening name format for AHV: ARIPAKA HARSHAVARDHAN
  const displayName =
    initials.toUpperCase() === "AHV"
      ? "ARIPAKA HARSHAVARDHAN"
      : portfolio.profile.name.toUpperCase();
  const firstWordLen = displayName.indexOf(" ");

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

    // Stage 5 energy line activates once 3D logo + dimensional name complete (~2.95s)
    const lineTimer = window.setTimeout(() => {
      setShowEnergyLine(true);
    }, 2950);

    // Automatically enter homepage after 1.5s hold (~4.45s total)
    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 4450);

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
          {/* Real 3D Extruded Diamond-Cut AHV Logo + Neural Field */}
          {webglReady && <IntroScene exiting={exiting} show3dLogo={use3dWebGL} />}

          {/* Volumetric obsidian-violet-cyan atmospheric haze behind logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] sm:h-[540px] sm:w-[540px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(16,16,24,0.18) 50%, rgba(34,211,238,0.14) 76%, transparent 100%)",
            }}
          />

          {/* Controlled light pulse when 3D assembly locks */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.5, 1.45, 1.9], opacity: [0, 0.38, 0] }}
            transition={{ delay: 1.65, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-[43%] h-52 w-52 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.36),rgba(139,92,246,0.22),transparent_72%)] blur-2xl"
          />

          {/* Fallback SVG monogram ONLY if WebGL unavailable or custom non-AHV initials */}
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

          {/* Bottom-aligned typography anchored neatly underneath the centered 3D AHV sculpture */}
          <div
            className={`relative z-10 flex w-full max-w-5xl flex-col items-center gap-5 text-center ${
              use3dWebGL ? "mt-[145px] sm:mt-[200px]" : "mt-2"
            }`}
          >
            {/* Stage 4: Individual 3D metallic bevelled letter reveal */}
            <div
              className="relative overflow-hidden px-2 py-1"
              style={{ perspective: "900px" }}
            >
              <p
                aria-label={displayName}
                className="font-name intro-3d-name flex flex-wrap justify-center text-[clamp(1.22rem,3.6vw,2.65rem)] font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.22em]"
              >
                {displayName.split("").map((char, idx) => {
                  const isSecond = firstWordLen !== -1 && idx > firstWordLen;
                  const progress =
                    isSecond
                      ? (idx - firstWordLen) / Math.max(displayName.length - firstWordLen, 1)
                      : 0;
                  const colorClass = !isSecond
                    ? "intro-letter-silver"
                    : progress > 0.56
                      ? "intro-letter-cyan"
                      : "intro-letter-violet";
                  return (
                    <span
                      key={`${char}-${idx}`}
                      className="inline-block overflow-hidden"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <motion.span
                        className={`inline-block ${colorClass}`}
                        initial={{ y: "105%", z: -90, opacity: 0, rotateX: -52 }}
                        animate={{ y: "0%", z: 0, opacity: 1, rotateX: 0 }}
                        transition={{
                          delay: 1.72 + idx * 0.028,
                          duration: 0.48,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    </span>
                  );
                })}
              </p>

              {/* Soft metallic sheen sweeping across characters */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-135%" }}
                animate={{ x: "150%" }}
                transition={{ delay: 2.55, duration: 0.9, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </div>

            {/* Stage 5: Minimal thin violet-to-cyan energy line + soft pulse (NO button, NO subtitle) */}
            <div
              aria-hidden="true"
              className="relative h-[2px] w-44 overflow-hidden rounded-full bg-white/10 sm:w-72"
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
                className="relative h-full w-full origin-left bg-gradient-to-r from-[#8b5cf6] via-[#cbd5e1] to-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.8)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
