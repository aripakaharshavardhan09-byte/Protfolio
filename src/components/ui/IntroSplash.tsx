"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const IntroScene = dynamic(
  () => import("@/components/scenes/IntroScene").then((m) => m.IntroScene),
  { ssr: false },
);

const INTRO_SESSION_KEY = "ahv_intro_seen";
export const OPEN_INTRO_EVENT = "ahv:open-intro";
const FULL_NAME = "ARIPAKA HARSHA VARDHAN";

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const dismiss = useCallback(() => {
    clearAllTimers();
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Ignore storage failures
    }
    setExiting(true);
    const t = window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      setReadyToEnter(false);
      document.body.style.overflow = "";
    }, 620);
    timersRef.current.push(t);
  }, []);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    setExiting(false);
    setReadyToEnter(false);
    setVisible(true);
    document.body.style.overflow = "hidden";

    // Phase 4 (name + subtitle) finishes at ~3.2s -> highlight Enter Portfolio + 2s countdown bar
    const readyTimer = window.setTimeout(() => {
      setReadyToEnter(true);
    }, 3200);

    // Wait 2.0s after sequence completion (total 5.2s); if no response, auto-enter Home
    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 5200);

    timersRef.current.push(readyTimer, autoTimer);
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
        // Proceed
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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="AHV Opening Introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.04 : 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050508] px-6 text-[#f8fafc]"
        >
          {/* Phase 1 & 2: Three.js WebGL neural energy & converging particles */}
          <IntroScene exiting={exiting} />

          {/* Subtle project-palette atmospheric bloom (deep #050508 + #8B5CF6 + #22D3EE) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[125px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(16,16,24,0.22) 48%, rgba(34,211,238,0.16) 72%, transparent 100%)",
            }}
          />

          {/* Controlled energy pulse behind monogram upon assembly (~2.1s) */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: [0.55, 1.45, 1.75], opacity: [0, 0.45, 0] }}
            transition={{ delay: 1.95, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.38),rgba(139,92,246,0.22),transparent_72%)] blur-xl"
          />

          {/* NO diamond frame, NO circle, NO square, NO enclosing badge around AHV */}
          <div className="relative z-10 flex flex-col items-center gap-8 text-center">
            {/* Phase 3: Interconnected continuous-stroke AHV metallic chrome assembly */}
            <div className="relative overflow-hidden px-4 py-2">
              <svg
                viewBox="0 0 116 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-auto drop-shadow-[0_0_28px_rgba(139,92,246,0.52)] sm:h-24"
                aria-label="AHV"
              >
                <defs>
                  <linearGradient
                    id="sigChrome"
                    gradientUnits="userSpaceOnUse"
                    x1="8"
                    y1="8"
                    x2="108"
                    y2="40"
                  >
                    <stop offset="0%" stopColor="#F8FAFC" />
                    <stop offset="40%" stopColor="#C0C0C0" />
                    <stop offset="72%" stopColor="#F8FAFC" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                  <linearGradient
                    id="sigEnergy"
                    gradientUnits="userSpaceOnUse"
                    x1="14"
                    y1="26"
                    x2="68"
                    y2="26"
                  >
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="50%" stopColor="#C0C0C0" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>

                {/* A */}
                <motion.path
                  d="M8 40 L22 8 L36 40"
                  stroke="url(#sigChrome)"
                  strokeWidth="5.4"
                  strokeLinecap="butt"
                  strokeLinejoin="bevel"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.05, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Left spine of H */}
                <motion.path
                  d="M44 8 L44 40"
                  stroke="url(#sigChrome)"
                  strokeWidth="5.4"
                  strokeLinecap="butt"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.28, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Continuous energy crossbar bridging A & H */}
                <motion.path
                  d="M14.5 26 L68 26"
                  stroke="url(#sigEnergy)"
                  strokeWidth="4.6"
                  strokeLinecap="butt"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Shared right spine of H */}
                <motion.path
                  d="M68 8 L68 40"
                  stroke="url(#sigChrome)"
                  strokeWidth="5.4"
                  strokeLinecap="butt"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Interconnected V linked seamlessly from H top-right */}
                <motion.path
                  d="M68 8 L88 40 L108 8"
                  stroke="url(#sigChrome)"
                  strokeWidth="5.4"
                  strokeLinecap="butt"
                  strokeLinejoin="bevel"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.62, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              {/* Thin accent light beam sweeping across logo */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "145%" }}
                transition={{ delay: 1.98, duration: 0.72, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#22d3ee]/45 to-transparent"
              />
            </div>

            {/* Phase 4: Character-by-character masked reveal of ARIPAKA HARSHA VARDHAN */}
            <div className="flex flex-col items-center gap-3">
              <p
                aria-label={FULL_NAME}
                className="font-name flex flex-wrap justify-center text-xl font-extrabold uppercase tracking-[0.14em] text-[#f8fafc] sm:text-4xl sm:tracking-[0.2em]"
              >
                {FULL_NAME.split("").map((char, idx) => (
                  <span key={`${char}-${idx}`} className="inline-block overflow-hidden">
                    <motion.span
                      className={`inline-block ${idx >= 15 ? "text-[#22d3ee]" : idx >= 8 ? "text-[#8b5cf6]" : "text-[#f8fafc]"}`}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        delay: 2.15 + idx * 0.024,
                        duration: 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  </span>
                ))}
              </p>

              {/* Subtitle: AI & ML DEVELOPER */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.75, duration: 0.45, ease: "easeOut" }}
                className="font-tech text-xs font-medium uppercase tracking-[0.3em] text-[#94a3b8] sm:text-sm"
              >
                AI &amp; ML DEVELOPER
              </motion.p>
            </div>

            {/* Phase 5: Explicit Enter Portfolio button (waits 2s after completion if no click) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: readyToEnter ? 1 : 0.72, y: 0 }}
              transition={{ delay: readyToEnter ? 0 : 1.8, duration: 0.35 }}
              className="flex flex-col items-center gap-2.5 pt-2"
            >
              <button
                type="button"
                onClick={dismiss}
                className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-2.5 font-tech text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                  readyToEnter
                    ? "border border-[#22d3ee] bg-[#8b5cf6]/25 text-[#f8fafc] shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:bg-[#8b5cf6]/40"
                    : "border border-white/15 bg-white/5 text-[#94a3b8] hover:border-[#8b5cf6] hover:text-[#f8fafc]"
                }`}
              >
                Enter Portfolio
              </button>
              <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                {readyToEnter && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.0, ease: "linear" }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee]"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
