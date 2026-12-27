"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INTRO_SESSION_KEY = "ahv_intro_seen";

export function IntroSplash() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    // Respect reduced motion & show once per browser session
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "true") return;
    } catch {
      // Proceed even if storage unavailable
    }

    const startId = window.setTimeout(() => setVisible(true), 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const endId = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      document.body.style.overflow = prevOverflow;
    }, 2450);

    return () => {
      window.clearTimeout(startId);
      window.clearTimeout(endId);
      document.body.style.overflow = prevOverflow;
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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050508] px-6 text-[#f8fafc]"
        >
          {/* Stylish architectural drafting grid & subtle radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.28]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(139,92,246,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 62% at 50% 50%, #000 18%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 68% 62% at 50% 50%, #000 18%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(34,211,238,0.18) 55%, transparent 78%)",
            }}
          />

          {/* Drafting corner brackets */}
          <span aria-hidden="true" className="absolute left-6 top-6 h-7 w-7 border-l border-t border-[#8b5cf6]/50 sm:left-10 sm:top-10" />
          <span aria-hidden="true" className="absolute right-6 top-6 h-7 w-7 border-r border-t border-[#22d3ee]/50 sm:right-10 sm:top-10" />
          <span aria-hidden="true" className="absolute bottom-6 left-6 h-7 w-7 border-b border-l border-[#22d3ee]/50 sm:bottom-10 sm:left-10" />
          <span aria-hidden="true" className="absolute bottom-6 right-6 h-7 w-7 border-b border-r border-[#8b5cf6]/50 sm:bottom-10 sm:right-10" />

          {/* Diagonal subtle drafting crosshairs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute h-[520px] w-[520px] opacity-[0.18]"
            fill="none"
          >
            <circle cx="300" cy="300" r="210" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="4 8" />
            <circle cx="300" cy="300" r="250" stroke="#22d3ee" strokeWidth="0.6" />
            <line x1="0" y1="300" x2="600" y2="300" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 10" />
            <line x1="300" y1="0" x2="300" y2="600" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 10" />
          </svg>

          {/* Main monogram + name reveal */}
          <div className="relative z-10 flex flex-col items-center gap-7 text-center">
            <svg
              viewBox="0 0 116 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-auto drop-shadow-[0_0_24px_rgba(139,92,246,0.45)] sm:h-20"
              aria-label="AHV"
            >
              <defs>
                <linearGradient id="introSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="55%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
                <linearGradient id="introAccent" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="55%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
              <motion.path
                d="M6 36 L22 6 L38 36"
                stroke="url(#introSilver)"
                strokeWidth="3.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M44 6 L44 36 M68 6 L68 36"
                stroke="url(#introSilver)"
                strokeWidth="3.8"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M78 6 L94 36 L110 6"
                stroke="url(#introSilver)"
                strokeWidth="3.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M15 24 L68 24"
                stroke="url(#introAccent)"
                strokeWidth="3.2"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="22"
                cy="6"
                r="2.2"
                fill="#8B5CF6"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.25 }}
              />
              <motion.circle
                cx="94"
                cy="36"
                r="2.2"
                fill="#22D3EE"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.25 }}
              />
            </svg>

            <div className="space-y-2.5 overflow-hidden">
              <motion.p
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-name text-2xl font-bold uppercase tracking-[0.18em] text-[#f8fafc] sm:text-4xl sm:tracking-[0.22em]"
              >
                HARSHA VARDHAN{" "}
                <span className="gradient-accent-text">ARIPAKA</span>
              </motion.p>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto h-[1px] w-48 origin-center bg-gradient-to-r from-transparent via-[#22d3ee] to-transparent sm:w-72"
              />

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#94a3b8] sm:text-xs"
              >
                AI &amp; ML · Full-Stack · 3D Systems
              </motion.p>
            </div>
          </div>

          {/* Discreet Skip / Enter button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 z-10 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-tech text-[11px] uppercase tracking-[0.18em] text-[#cbd5e1] backdrop-blur-md transition-colors hover:border-[#22d3ee] hover:text-white"
          >
            Enter Portfolio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
