"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

type GreetingId = "hi" | "hello" | "welcome";

interface GreetingState {
  id: GreetingId;
  text: string;
  accentBorder: string;
  accentGlow: string;
  dotColor: string;
}

const GREETINGS: GreetingState[] = [
  {
    id: "hi",
    text: "Hi! 👋",
    accentBorder: "linear-gradient(135deg, #32e5ff 0%, #168bff 100%)",
    accentGlow: "rgba(50, 229, 255, 0.34)",
    dotColor: "#32e5ff",
  },
  {
    id: "hello",
    text: "Hello! 😊",
    accentBorder: "linear-gradient(135deg, #4169ff 0%, #8655ff 100%)",
    accentGlow: "rgba(134, 85, 255, 0.36)",
    dotColor: "#8655ff",
  },
  {
    id: "welcome",
    text: "Welcome to my portfolio! ✨",
    accentBorder: "linear-gradient(135deg, #32e5ff 0%, #ab4dff 100%)",
    accentGlow: "rgba(171, 77, 255, 0.34)",
    dotColor: "#ab4dff",
  },
];

type ZoneType = "body" | "face" | "hand" | "code";

/**
 * Approved Reference 01 half-body waving developer character inside
 * the EXACT existing orbital ring structure (outer dashed ring + inner arc + hairline).
 * Scaled ~20% larger with 3 distinct greeting states, subtle hit zones,
 * and a sleek floating glass conversation bubble.
 */
export function DeveloperCharacter() {
  const { motionEnabled } = usePreferences();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [greetIdx, setGreetIdx] = useState(-1);
  const [activeGreeting, setActiveGreeting] = useState<GreetingState | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [activeZone, setActiveZone] = useState<ZoneType | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const zoneTimerRef = useRef<number | null>(null);
  const typeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (zoneTimerRef.current) window.clearTimeout(zoneTimerRef.current);
      if (typeTimerRef.current) window.clearInterval(typeTimerRef.current);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    setParallax({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const triggerReaction = (zone: ZoneType) => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    if (zoneTimerRef.current) window.clearTimeout(zoneTimerRef.current);
    if (typeTimerRef.current) window.clearInterval(typeTimerRef.current);

    const nextIdx = (greetIdx + 1) % GREETINGS.length;
    const next = GREETINGS[nextIdx];
    setGreetIdx(nextIdx);
    setActiveGreeting(next);
    setActiveZone(zone);

    if (!motionEnabled) {
      setTypedLength(next.text.length);
    } else {
      const chars = Array.from(next.text);
      setTypedLength(0);
      let i = 0;
      typeTimerRef.current = window.setInterval(() => {
        i += 1;
        setTypedLength(i);
        if (i >= chars.length && typeTimerRef.current) {
          window.clearInterval(typeTimerRef.current);
        }
      }, 28);
    }

    zoneTimerRef.current = window.setTimeout(() => setActiveZone(null), 650);
    hideTimerRef.current = window.setTimeout(() => {
      setActiveGreeting(null);
    }, 3200);
  };

  const displayedText = activeGreeting
    ? Array.from(activeGreeting.text).slice(0, typedLength).join("")
    : "";

  const reactionTilt =
    activeZone === "hand"
      ? { rotate: 2.5, scale: 1.035 }
      : activeZone === "face"
        ? { rotate: -1.6, scale: 1.03 }
        : activeZone === "code"
          ? { rotate: 0, scale: 1.028 }
          : activeZone === "body"
            ? { rotate: 0, scale: 1.025 }
            : { rotate: 0, scale: 1 };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[500px] lg:max-w-[600px] xl:max-w-[650px]"
    >
      {/* Dual-shade atmospheric halo behind orbital ring (cyan left, violet right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full blur-[86px] transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 24% 52%, rgba(50,229,255,0.36), transparent 56%), radial-gradient(circle at 78% 48%, rgba(171,77,255,0.4), transparent 58%)",
        }}
      />

      {/* Color-patterned dot matrix directly behind character (cyan -> electric blue -> violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(50,229,255,0.85) 1.45px, transparent 1.7px)",
          backgroundSize: "18px 18px",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.68) 48%, transparent 74%)",
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.68) 48%, transparent 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-65 mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(171,77,255,0.9) 1.45px, transparent 1.7px)",
          backgroundSize: "18px 18px",
          backgroundPosition: "9px 9px",
          WebkitMaskImage:
            "linear-gradient(125deg, transparent 12%, rgba(0,0,0,0.85) 56%, rgba(0,0,0,0.95) 100%), radial-gradient(circle at 50% 50%, #000 0%, transparent 72%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "radial-gradient(circle at 68% 48%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 45%, transparent 74%)",
        }}
      />

      {/* Exact existing SVG orbital ring count (outer dashed ring + inner glowing arc + fine perimeter hairline) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 560"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="orbGradA" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#32E5FF" />
            <stop offset="50%" stopColor="#168BFF" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#AB4DFF" />
          </linearGradient>
          <linearGradient id="orbGradB" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#32E5FF" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#030611" stopOpacity="0" />
            <stop offset="100%" stopColor="#8655FF" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Outer segmented ring rotating clockwise */}
        <g className={motionEnabled ? "animate-orbit-cw origin-center" : ""}>
          <circle
            cx="280"
            cy="280"
            r="242"
            stroke="url(#orbGradA)"
            strokeWidth="1.6"
            strokeDasharray="118 40 58 64"
            opacity="0.78"
          />
          <circle cx="522" cy="280" r="4.8" fill="#AB4DFF" />
          <circle cx="38" cy="280" r="4.4" fill="#32E5FF" />
          <circle cx="280" cy="38" r="2.8" fill="#F4F7FF" />
        </g>

        {/* Inner glowing arc rotating counter-clockwise */}
        <g className={motionEnabled ? "animate-orbit-ccw origin-center" : ""}>
          <circle
            cx="280"
            cy="280"
            r="204"
            stroke="url(#orbGradB)"
            strokeWidth="2.6"
            strokeDasharray="148 86 184 114"
            strokeLinecap="round"
            opacity="0.92"
          />
          <circle cx="110" cy="170" r="3.6" fill="#32E5FF" />
          <circle cx="448" cy="390" r="4.2" fill="#AB4DFF" />
        </g>

        {/* Ultra-fine static perimeter hairline */}
        <circle
          cx="280"
          cy="280"
          r="262"
          stroke="url(#orbGradA)"
          strokeWidth="0.8"
          strokeDasharray="4 14"
          opacity="0.4"
        />
      </svg>

      {/* Stylish glass conversation bubble (never covers face/eyes/name/buttons) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {activeGreeting ? activeGreeting.text : ""}
      </div>

      <AnimatePresence>
        {activeGreeting && (
          <motion.div
            key={activeGreeting.id}
            data-greeting-bubble={activeGreeting.id}
            aria-hidden="true"
            initial={motionEnabled ? { opacity: 0, y: 12, scale: 0.9 } : { opacity: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={motionEnabled ? { opacity: 0, y: -6, scale: 0.92 } : { opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            style={{
              background: `linear-gradient(145deg, rgba(10,16,36,0.9), rgba(21,19,43,0.88)) padding-box, ${activeGreeting.accentBorder} border-box`,
              border: "1px solid transparent",
              boxShadow: `0 18px 40px -12px rgba(0,0,0,0.82), 0 0 28px -6px ${activeGreeting.accentGlow}`,
            }}
            className="pointer-events-none absolute left-2 top-3 z-30 max-w-[240px] rounded-2xl px-4 py-2.5 backdrop-blur-xl sm:left-4 sm:top-4 sm:max-w-[280px] sm:px-5 sm:py-3"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: activeGreeting.dotColor,
                  boxShadow: `0 0 10px ${activeGreeting.dotColor}`,
                }}
              />
              <span className="font-heading text-sm font-semibold tracking-tight text-white sm:text-[15px]">
                {displayedText}
              </span>
            </div>
            {/* Directional pointer pointing subtly toward the character */}
            <span
              className="absolute -bottom-[7px] right-7 h-3 w-3 rotate-45 border-b border-r border-[#8655ff]/60 bg-[#12152e]"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle golden glow pulse over hoodie </> emblem on tap */}
      <AnimatePresence>
        {activeZone === "code" && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 0.9, scale: 1.25 }}
            exit={{ opacity: 0, scale: 1.55 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-[22%] left-[52%] z-20 h-28 w-28 -translate-x-1/2 rounded-full blur-2xl"
            style={{ background: "rgba(255, 202, 85, 0.55)" }}
          />
        )}
      </AnimatePresence>

      {/* Subtle cyan halo glow near face/glasses on face tap */}
      <AnimatePresence>
        {activeZone === "face" && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.65, scale: 1.15 }}
            exit={{ opacity: 0, scale: 1.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none absolute left-[56%] top-[34%] z-20 h-32 w-32 -translate-x-1/2 rounded-full blur-2xl"
            style={{ background: "rgba(50, 229, 255, 0.45)" }}
          />
        )}
      </AnimatePresence>

      {/* Half-body developer character image matching Reference 01 — enlarged ~20% */}
      <div className="relative z-10 h-[90%] w-[90%] select-none">
        <motion.div
          animate={
            motionEnabled
              ? {
                  rotateY: parallax.x * 6.5,
                  rotateX: -parallax.y * 4.5,
                  x: parallax.x * 8,
                  y: parallax.y * 5,
                  rotate: reactionTilt.rotate,
                  scale: reactionTilt.scale,
                }
              : undefined
          }
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          style={{ transformPerspective: 960 }}
          className="relative h-full w-full"
        >
          {/* Full character click/tap button */}
          <button
            type="button"
            onClick={() => triggerReaction("body")}
            aria-label="Aripaka Harsha Vardhan waving developer character — click or tap to say hello"
            className="relative h-full w-full cursor-pointer border-0 bg-transparent p-0 outline-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32e5ff]"
          >
            <Image
              src="/images/developer-character.webp"
              alt="Stylized half-body waving developer character wearing black glasses and a black hoodie with a golden coding symbol"
              fill
              priority
              draggable={false}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 460px, 620px"
              className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_28px_rgba(50,229,255,0.24)] drop-shadow-[0_0_46px_rgba(134,85,255,0.28)]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              }}
            />
          </button>

          {/* Subtle interactive hit regions (invisible — zero clutter) */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => triggerReaction("hand")}
            className="absolute left-[14%] top-[34%] h-[28%] w-[24%] cursor-pointer border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent]"
          />
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => triggerReaction("face")}
            className="absolute left-[42%] top-[16%] h-[30%] w-[34%] cursor-pointer border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent]"
          />
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => triggerReaction("code")}
            className="absolute left-[40%] top-[56%] h-[22%] w-[28%] cursor-pointer border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent]"
          />
        </motion.div>
      </div>
    </div>
  );
}
