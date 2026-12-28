"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

const GREETINGS = ["Hi!", "Hello!", "Welcome to my portfolio!"];

/**
 * Approved Reference 01 half-body waving developer character inside
 * animated cyan-left / violet-right orbital rings with travelling starlight beads.
 * Uses the exact supplied character identity — zero fake 3D robot.
 */
export function DeveloperCharacter() {
  const { motionEnabled } = usePreferences();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [greetIdx, setGreetIdx] = useState(-1);
  const [greetText, setGreetText] = useState<string | null>(null);
  const [pulse, setPulse] = useState(false);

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

  const handleTap = () => {
    const next = (greetIdx + 1) % GREETINGS.length;
    setGreetIdx(next);
    setGreetText(GREETINGS[next]);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 550);
    window.setTimeout(() => {
      setGreetText((curr) => (curr === GREETINGS[next] ? null : curr));
    }, 2400);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[460px] lg:max-w-[540px]"
    >
      {/* Dual-shade atmospheric halo behind orbital ring (cyan left, violet right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-[78px]"
        style={{
          background:
            "radial-gradient(circle at 26% 52%, rgba(56,223,255,0.34), transparent 58%), radial-gradient(circle at 76% 48%, rgba(147,51,234,0.38), transparent 60%)",
        }}
      />

      {/* Animated SVG Orbital Rings matching Reference 01 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 560"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="orbGradA" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38DFFF" />
            <stop offset="50%" stopColor="#168BFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="orbGradB" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#38DFFF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#050812" stopOpacity="0" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Outer segmented ring rotating clockwise */}
        <g className={motionEnabled ? "animate-orbit-cw origin-center" : ""}>
          <circle
            cx="280"
            cy="280"
            r="242"
            stroke="url(#orbGradA)"
            strokeWidth="1.4"
            strokeDasharray="110 42 54 68"
            opacity="0.7"
          />
          <circle cx="522" cy="280" r="4.5" fill="#A855F7" />
          <circle cx="38" cy="280" r="4" fill="#38DFFF" />
          <circle cx="280" cy="38" r="2.6" fill="#DCE5F5" />
        </g>

        {/* Inner glowing arc rotating counter-clockwise */}
        <g className={motionEnabled ? "animate-orbit-ccw origin-center" : ""}>
          <circle
            cx="280"
            cy="280"
            r="204"
            stroke="url(#orbGradB)"
            strokeWidth="2.4"
            strokeDasharray="140 90 180 120"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx="110" cy="170" r="3.4" fill="#38DFFF" />
          <circle cx="448" cy="390" r="3.8" fill="#A855F7" />
        </g>

        {/* Ultra-fine static perimeter hairline */}
        <circle
          cx="280"
          cy="280"
          r="262"
          stroke="url(#orbGradA)"
          strokeWidth="0.75"
          strokeDasharray="4 14"
          opacity="0.35"
        />
      </svg>

      {/* Brief greeting chip on tap (subtle, non-obstructive) */}
      <AnimatePresence>
        {greetText && (
          <motion.span
            key={greetText}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.92 }}
            transition={{ duration: 0.24 }}
            className="pointer-events-none absolute -top-2 z-30 rounded-full border border-[#38dfff]/55 bg-[#080b16]/92 px-4 py-1 font-tech text-xs font-medium text-[#f8fafc] shadow-[0_0_20px_rgba(56,223,255,0.3)] backdrop-blur-md"
          >
            {greetText}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Half-body developer character image matching Reference 01 */}
      <button
        type="button"
        onClick={handleTap}
        aria-label="Aripaka Harsha Vardhan waving developer character — click or tap to say hello"
        className="relative z-10 h-[86%] w-[86%] cursor-pointer select-none border-0 bg-transparent p-0 outline-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38dfff]"
      >
        <motion.div
          animate={
            motionEnabled
              ? {
                  rotateY: parallax.x * 7,
                  rotateX: -parallax.y * 4.5,
                  x: parallax.x * 8,
                  y: parallax.y * 5,
                  scale: pulse ? 1.03 : 1,
                }
              : undefined
          }
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          style={{ transformPerspective: 900 }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/developer-character.webp"
            alt="Stylized half-body waving developer character wearing black glasses and a black hoodie with a golden coding symbol"
            fill
            priority
            draggable={false}
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 420px, 500px"
            className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_26px_rgba(56,223,255,0.2)] drop-shadow-[0_0_40px_rgba(147,51,234,0.24)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
            }}
          />
        </motion.div>
      </button>
    </div>
  );
}
