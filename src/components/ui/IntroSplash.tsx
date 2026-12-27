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

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [showEnergyLine, setShowEnergyLine] = useState(false);
  const timersRef = useRef<number[]>([]);
  const exitingRef = useRef(false);

  const fullName = portfolio.profile.name.toUpperCase();
  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";
  const words = fullName.split(" ");
  const firstWordLen = words[0]?.length ?? 0;
  const secondWordEnd = words.length > 2 ? firstWordLen + 1 + (words[1]?.length ?? 0) : fullName.length;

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
    }, 640);
    timersRef.current.push(t);
  }, []);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    exitingRef.current = false;
    setExiting(false);
    setShowEnergyLine(false);
    setVisible(true);
    document.body.style.overflow = "hidden";

    // Stage 4: Thin violet-to-cyan energy line appears once logo + name settle (~2.85s)
    const lineTimer = window.setTimeout(() => {
      setShowEnergyLine(true);
    }, 2850);

    // Stage 5: Automatically enter homepage after exactly 1.5s wait (total ~4.35s)
    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 4350);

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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${initials} Opening Introduction — click or tap anywhere to enter`}
          onClick={dismiss}
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.055 : 1 }}
          exit={{ opacity: 0, scale: 1.055 }}
          transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex h-[100dvh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#050508] px-6 text-[#f8fafc] [-webkit-tap-highlight-color:transparent]"
        >
          {/* Stage 1 & 2: Three.js WebGL neural network & converging particles */}
          <IntroScene exiting={exiting} />

          {/* Volumetric project-palette atmospheric illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(16,16,24,0.22) 48%, rgba(34,211,238,0.16) 72%, transparent 100%)",
            }}
          />

          {/* Controlled energy pulse behind monogram upon completion */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.52, opacity: 0 }}
            animate={{ scale: [0.52, 1.45, 1.8], opacity: [0, 0.42, 0] }}
            transition={{ delay: 1.72, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.38),rgba(139,92,246,0.22),transparent_72%)] blur-2xl"
          />

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-8 text-center">
            {/* Stage 2: 3D Metallic AHV Monogram with subtle formation rotation & light sweep */}
            <motion.div
              initial={{ rotateY: -22, rotateX: 10, scale: 0.92, opacity: 0.6 }}
              animate={{ rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }}
              transition={{ delay: 0.65, duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
              className="relative overflow-hidden px-4 py-2"
            >
              <AhvLogoMark
                variant="3d"
                tone="dark"
                animated
                initials={initials}
                label={initials}
                className="h-16 w-auto drop-shadow-[0_0_28px_rgba(139,92,246,0.52)] sm:h-24"
              />

              {/* Thin violet-to-cyan light beam sweep across logo */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-135%" }}
                animate={{ x: "155%" }}
                transition={{ delay: 1.75, duration: 0.72, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#22d3ee]/45 to-transparent"
              />
            </motion.div>

            {/* Stage 3: Dimensional uppercase metallic bevelled full name (NO subtitle!) */}
            <div className="relative overflow-hidden px-2 py-1">
              <p
                aria-label={fullName}
                className="font-name intro-bevel-text flex flex-wrap justify-center text-[clamp(1.35rem,4.4vw,2.85rem)] font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.2em]"
              >
                {fullName.split("").map((char, idx) => {
                  const toneClass =
                    words.length > 2 && idx > secondWordEnd
                      ? "text-[#22d3ee]"
                      : idx > firstWordLen
                        ? "text-[#8b5cf6]"
                        : "text-[#f8fafc]";
                  return (
                    <span key={`${char}-${idx}`} className="inline-block overflow-hidden">
                      <motion.span
                        className={`inline-block ${toneClass}`}
                        initial={{ y: "112%", opacity: 0, rotateX: -35 }}
                        animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                        transition={{
                          delay: 1.88 + idx * 0.022,
                          duration: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    </span>
                  );
                })}
              </p>

              {/* Soft moving metallic gradient sheen sweeping across the name */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "145%" }}
                transition={{ delay: 2.6, duration: 0.9, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </div>

            {/* Stage 4: Minimal horizontal violet-to-cyan energy line (NO Enter button!) */}
            <div
              aria-hidden="true"
              className="relative h-[2px] w-44 overflow-hidden rounded-full bg-white/10 sm:w-64"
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
                className="h-full w-full origin-left bg-gradient-to-r from-[#8b5cf6] via-[#cbd5e1] to-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.8)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
