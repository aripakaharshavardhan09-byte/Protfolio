"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AHV_SHAPES, AHV_VIEWBOX } from "@/components/ui/AhvLogoMark";

const INTRO_SESSION_KEY = "ahv_intro_seen";
export const OPEN_INTRO_EVENT = "ahv:open-intro";

type IntroPhase =
  | "idle"
  | "logo-animating"
  | "name-revealing"
  | "ready"
  | "entering"
  | "completed";

function WaterFillAhvMark({ restartKey }: { restartKey: number }) {
  const uid = useId().replace(/:/g, "");
  const clipId = `ahv-water-clip-${uid}`;
  const gradId = `ahv-water-grad-${uid}`;
  const rimId = `ahv-water-rim-${uid}`;

  return (
    <svg
      key={restartKey}
      viewBox={AHV_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[68px] w-auto drop-shadow-[0_0_28px_rgba(50,229,255,0.45)] sm:h-[88px] md:h-[96px]"
      role="img"
      aria-label="AHV liquid water-fill monogram"
    >
      <defs>
        {/* Exact finalized AHV monogram geometry mask (A no crossbar, H internal bar only, connected H-V) */}
        <clipPath id={clipId}>
          <polygon points={AHV_SHAPES.aPoly} />
          <polygon points={AHV_SHAPES.hLeftPoly} />
          <polygon points={AHV_SHAPES.hBarPoly} />
          <polygon points={AHV_SHAPES.hRightPoly} />
          <polygon points={AHV_SHAPES.vPoly} />
        </clipPath>

        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#32E5FF" />
          <stop offset="46%" stopColor="#168BFF" />
          <stop offset="76%" stopColor="#8655FF" />
          <stop offset="100%" stopColor="#AB4DFF" />
        </linearGradient>

        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#32E5FF" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#F4F7FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#AB4DFF" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Translucent glass shell outline */}
      <g opacity="0.22" fill="#f4f7ff">
        <polygon points={AHV_SHAPES.aPoly} />
        <polygon points={AHV_SHAPES.hLeftPoly} />
        <polygon points={AHV_SHAPES.hBarPoly} />
        <polygon points={AHV_SHAPES.hRightPoly} />
        <polygon points={AHV_SHAPES.vPoly} />
      </g>

      {/* Animated rising liquid wave filling the exact AHV monogram */}
      <g clipPath={`url(#${clipId})`}>
        <g className="ahv-water-rise">
          <path
            className="ahv-water-wave"
            d="M0 12 Q18 2 36 12 T72 12 T108 12 T144 12 T180 12 T216 12 T252 12 T288 12 L288 110 L0 110 Z"
            fill={`url(#${gradId})`}
          />
          <path
            className="ahv-water-wave"
            d="M0 15 Q18 6 36 15 T72 15 T108 15 T144 15 T180 15 T216 15 T252 15 T288 15 L288 110 L0 110 Z"
            fill="#ffffff"
            opacity="0.22"
          />
        </g>
      </g>

      {/* Sharp luminous chrome outline */}
      <g stroke={`url(#${rimId})`} strokeWidth="0.9" fill="none" strokeLinejoin="miter">
        <polygon points={AHV_SHAPES.aPoly} />
        <polygon points={AHV_SHAPES.hLeftPoly} />
        <polygon points={AHV_SHAPES.hBarPoly} />
        <polygon points={AHV_SHAPES.hRightPoly} />
        <polygon points={AHV_SHAPES.vPoly} />
      </g>
    </svg>
  );
}

/**
 * Brand-new Aurora Ring + Water-Fill AHV Logo Interface.
 * Zero WebGL/R3F crash risk — pure GPU-accelerated CSS/SVG/Motion.
 * Opens once per session AND on double-clicking / double-tapping the AHV logo on the homepage.
 */
export function IntroSplash() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [runKey, setRunKey] = useState(0);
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
    }, 600);
    timersRef.current.push(t);
  }, [setIntroPhase]);

  const forceDismissKeyboard = useCallback(() => {
    if (
      phaseRef.current === "entering" ||
      phaseRef.current === "completed" ||
      phaseRef.current === "idle"
    ) {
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
    }, 520);
    timersRef.current.push(t);
  }, [setIntroPhase]);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    setRunKey((k) => k + 1);
    setIntroPhase("logo-animating");
    document.body.style.overflow = "hidden";

    const nameTimer = window.setTimeout(() => {
      setIntroPhase("name-revealing");
    }, 1500);

    const readyTimer = window.setTimeout(() => {
      setIntroPhase("ready");
    }, 2650);

    const autoTimer = window.setTimeout(() => {
      enterPortfolio();
    }, 4450);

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
      if (
        phaseRef.current === "logo-animating" ||
        phaseRef.current === "name-revealing" ||
        phaseRef.current === "ready" ||
        phaseRef.current === "entering"
      ) {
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

  const visible =
    phase === "logo-animating" ||
    phase === "name-revealing" ||
    phase === "ready" ||
    phase === "entering";
  const exiting = phase === "entering";
  const isReady = phase === "ready";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          data-intro-phase={phase}
          aria-label={
            isReady
              ? "AHV Opening Introduction — ready, click or tap anywhere to enter"
              : "AHV Opening Introduction — animating"
          }
          onClick={enterPortfolio}
          initial={{ opacity: 1 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.05 : 1,
            filter: exiting ? "blur(6px)" : "blur(0px)",
          }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#030611]/95 px-5 backdrop-blur-2xl [-webkit-tap-highlight-color:transparent] ${
            isReady ? "cursor-pointer" : "cursor-default"
          }`}
        >
          {/* Transparent silk atmospheric waves inside logo interface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[15%] top-[24%] h-[32vh] -rotate-[8deg] opacity-35 blur-[70px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(50,229,255,0.45) 26%, rgba(22,139,255,0.4) 50%, rgba(171,77,255,0.48) 76%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[15%] bottom-[16%] h-[24vh] rotate-[6deg] opacity-25 blur-[80px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(171,77,255,0.45) 30%, rgba(134,85,255,0.38) 54%, rgba(50,229,255,0.42) 80%, transparent 100%)",
            }}
          />

          {/* Aurora Ring surrounding the water-fill AHV monogram */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="relative flex h-[240px] w-[240px] items-center justify-center sm:h-[320px] sm:w-[320px]">
              {/* Rotating conic aurora glow outer layer */}
              <div
                aria-hidden="true"
                className="animate-aurora-spin absolute inset-0 rounded-full blur-[16px] opacity-85"
                style={{
                  background:
                    "conic-gradient(from 0deg, #32e5ff, #168bff, #8655ff, #ab4dff, transparent 58%, #32e5ff)",
                }}
              />
              {/* Crisp sharp counter-rotating aurora ring */}
              <div
                aria-hidden="true"
                className="animate-aurora-spin-reverse absolute inset-[8px] rounded-full p-[2.5px]"
                style={{
                  background:
                    "conic-gradient(from 120deg, #32e5ff, rgba(22,139,255,0.35), #ab4dff, rgba(134,85,255,0.2), #32e5ff)",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
                  mask:
                    "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
                }}
              />
              {/* Dark translucent glass core */}
              <div className="absolute inset-[14px] rounded-full bg-[#050918]/86 backdrop-blur-xl shadow-[inset_0_0_40px_rgba(50,229,255,0.14)]" />

              {/* Water-fill AHV logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.84 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 px-4"
              >
                <WaterFillAhvMark restartKey={runKey} />
              </motion.div>
            </div>
          </div>

          {/* Exact Homepage-style Name Lettering (ARIPAKA / HARSHA VARDHAN) with liquid 3D metallic finish */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity:
                phase === "name-revealing" || isReady || exiting ? 1 : 0,
              y:
                phase === "name-revealing" || isReady || exiting ? 0 : 20,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-8 flex flex-col items-center text-center"
          >
            <span className="font-aripaka mb-1.5 text-[clamp(1rem,1.9vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-[#f4f7ff]">
              ARIPAKA
            </span>
            <p className="font-name text-[clamp(1.75rem,4.8vw,3.9rem)] font-black uppercase tracking-[-0.025em]">
              <span className="relative inline-block whitespace-nowrap">
                <span aria-hidden="true" className="hero-3d-extrude pointer-events-none block select-none">
                  HARSHA VARDHAN
                </span>
                <span className="hero-liquid-face absolute inset-0 block">
                  HARSHA VARDHAN
                </span>
              </span>
            </p>

            {/* Minimal cyan-violet energy progress line */}
            <div
              aria-hidden="true"
              className="relative mt-6 h-[2.5px] w-48 overflow-hidden rounded-full bg-white/10 sm:w-72"
            >
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: isReady || exiting ? 1 : 0,
                  opacity: isReady || exiting ? 1 : 0,
                }}
                transition={{ duration: isReady ? 1.75 : 0.25, ease: "linear" }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#32e5ff] via-[#168bff] to-[#ab4dff] shadow-[0_0_16px_rgba(50,229,255,0.85)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
