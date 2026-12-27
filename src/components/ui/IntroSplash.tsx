"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INTRO_SESSION_KEY = "ahv_intro_seen";
export const OPEN_INTRO_EVENT = "ahv:open-intro";

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const startAutoDismiss = () => {
      document.body.style.overflow = "hidden";
      return window.setTimeout(() => {
        try {
          window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
        } catch {
          // Ignore storage errors
        }
        setVisible(false);
        document.body.style.overflow = "";
      }, 2600);
    };

    let autoTimer: number | undefined;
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
        // Proceed even if storage unavailable
      }
      if (!shouldSkip) {
        initTimer = window.setTimeout(() => {
          setVisible(true);
          autoTimer = startAutoDismiss();
        }, 0);
      }
    }

    const onOpenIntro = () => {
      if (autoTimer) window.clearTimeout(autoTimer);
      setVisible(true);
      autoTimer = startAutoDismiss();
    };

    window.addEventListener(OPEN_INTRO_EVENT, onOpenIntro);

    return () => {
      window.removeEventListener(OPEN_INTRO_EVENT, onOpenIntro);
      if (initTimer) window.clearTimeout(initTimer);
      if (autoTimer) window.clearTimeout(autoTimer);
      document.body.style.overflow = "";
    };
  }, [pathname]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="AHV Opening Introduction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050508] px-6 text-[#f8fafc]"
        >
          {/* Cinematic architectural blueprint grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.26]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(139,92,246,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)",
              backgroundSize: "58px 58px",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 62% at 50% 50%, #000 18%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 70% 62% at 50% 50%, #000 18%, transparent 100%)",
            }}
          />

          {/* Atmospheric dual radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.38) 0%, rgba(59,130,246,0.22) 45%, rgba(34,211,238,0.16) 72%, transparent 100%)",
            }}
          />

          {/* Cinematic laser scan sweep line */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "-52vh", opacity: 0 }}
            animate={{ y: "52vh", opacity: [0, 0.85, 0] }}
            transition={{ duration: 2.1, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent shadow-[0_0_24px_rgba(34,211,238,0.8)]"
          />

          {/* Sharp geometric diamond & hexagon drafting frame (NO plain round circles!) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute h-[440px] w-[440px] opacity-[0.3] sm:h-[580px] sm:w-[580px]"
            fill="none"
          >
            <motion.polygon
              points="300,34 566,300 300,566 34,300"
              stroke="url(#introFrameA)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.polygon
              points="300,82 488,191 488,409 300,518 112,409 112,191"
              stroke="#8b5cf6"
              strokeWidth="0.8"
              strokeDasharray="8 10"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
            <line x1="0" y1="300" x2="600" y2="300" stroke="#cbd5e1" strokeWidth="0.45" strokeDasharray="3 12" />
            <line x1="300" y1="0" x2="300" y2="600" stroke="#cbd5e1" strokeWidth="0.45" strokeDasharray="3 12" />
            <defs>
              <linearGradient id="introFrameA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          {/* Architectural corner brackets */}
          <span aria-hidden="true" className="absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-[#8b5cf6]/70 sm:left-10 sm:top-10" />
          <span aria-hidden="true" className="absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-[#22d3ee]/70 sm:right-10 sm:top-10" />
          <span aria-hidden="true" className="absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-[#22d3ee]/70 sm:bottom-10 sm:left-10" />
          <span aria-hidden="true" className="absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-[#8b5cf6]/70 sm:bottom-10 sm:right-10" />

          {/* Bold AHV Monogram + Bold Name ONLY (no subtitle words underneath!) */}
          <div className="relative z-10 flex flex-col items-center gap-8 text-center">
            <div className="relative overflow-hidden px-4 py-2">
              <svg
                viewBox="0 0 116 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-auto drop-shadow-[0_0_28px_rgba(139,92,246,0.55)] sm:h-24"
                aria-label="AHV"
              >
                <defs>
                  <linearGradient id="introSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor="#E2E8F0" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                  <linearGradient id="introAccent" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="50%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M6 36 L22 6 L38 36"
                  stroke="url(#introSilver)"
                  strokeWidth="5.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M44 6 L44 36 M68 6 L68 36"
                  stroke="url(#introSilver)"
                  strokeWidth="5.2"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.68, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M78 6 L94 36 L110 6"
                  stroke="url(#introSilver)"
                  strokeWidth="5.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M15 24 L68 24"
                  stroke="url(#introAccent)"
                  strokeWidth="4.4"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.polygon
                  points="22,1.5 26,6 22,10.5 18,6"
                  fill="#8B5CF6"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.74, duration: 0.24 }}
                />
                <motion.polygon
                  points="94,31.5 98,36 94,40.5 90,36"
                  fill="#22D3EE"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.84, duration: 0.24 }}
                />
              </svg>

              {/* Metallic sheen sweep */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "140%" }}
                transition={{ delay: 0.85, duration: 0.9, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </div>

            <div className="space-y-3 overflow-hidden">
              <motion.p
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="font-name text-2xl font-extrabold uppercase tracking-[0.16em] text-[#f8fafc] sm:text-5xl sm:tracking-[0.2em]"
              >
                HARSHA VARDHAN{" "}
                <span className="gradient-accent-text">ARIPAKA</span>
              </motion.p>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto h-[2px] w-56 origin-center bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent sm:w-80"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 z-10 rounded-full border border-white/20 bg-white/5 px-5 py-2 font-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f8fafc] backdrop-blur-md transition-colors hover:border-[#22d3ee] hover:bg-[#22d3ee]/10"
          >
            Enter Portfolio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
