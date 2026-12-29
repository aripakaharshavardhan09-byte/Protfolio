"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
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

/**
 * Animated reef-walk shimmering water reflection horizon + subtle stars matching
 * the supplied crystalline AHV logo reference image.
 */
function ReefWalkWaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = width < 640 ? 22 : 42;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.62),
      r: 0.7 + Math.random() * 1.15,
      twinkle: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? "#7eeeff" : i % 3 === 1 ? "#d8b4fe" : "#f8fafc",
    }));

    let rafId = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Sparse crisp sky stars above the horizon
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(time * 0.002 + s.twinkle));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rippling reef-walk water reflection horizon in lower 34%
      const horizonY = height * 0.66;
      const waterH = height - horizonY;

      // Subtle dark ocean base reflection gradient
      const baseGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      baseGrad.addColorStop(0, "rgba(3, 8, 22, 0.0)");
      baseGrad.addColorStop(0.28, "rgba(5, 12, 32, 0.68)");
      baseGrad.addColorStop(1, "rgba(2, 5, 14, 0.96)");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, horizonY, width, waterH);

      // Shimmering horizontal ripple streaks: cyan-teal under A/H, violet-magenta under H/V
      const t = time * 0.0022;
      const streakCount = width < 640 ? 48 : 84;
      for (let i = 0; i < streakCount; i++) {
        const depth = i / streakCount; // 0 near horizon -> 1 near bottom
        const y = horizonY + depth * depth * waterH * 0.95 + Math.sin(t * 1.4 + i * 0.9) * (1.2 + depth * 2.5);
        const perspective = 0.3 + depth * 1.1;

        // Left cyan reflection pillar (aligned with A / left H)
        const cyanX = width * 0.36 + Math.sin(t * 1.6 + i * 0.55) * (16 + depth * 44);
        const cyanW = (32 + Math.sin(t + i * 1.2) * 18) * perspective * (width < 640 ? 0.72 : 1.55);
        const cyanAlpha = (0.06 + 0.17 * (0.5 + 0.5 * Math.sin(t * 1.8 + i * 0.8))) * (1 - depth * 0.25);

        const cGrad = ctx.createLinearGradient(cyanX - cyanW, y, cyanX + cyanW, y);
        cGrad.addColorStop(0, "transparent");
        cGrad.addColorStop(0.5, `rgba(50, 229, 255, ${cyanAlpha.toFixed(3)})`);
        cGrad.addColorStop(1, "transparent");
        ctx.fillStyle = cGrad;
        ctx.fillRect(cyanX - cyanW, y, cyanW * 2, 1.5 + depth * 2.8);

        // Right violet/magenta reflection pillar (aligned with right H / V)
        const vioX = width * 0.62 + Math.cos(t * 1.4 + i * 0.48) * (16 + depth * 46);
        const vioW = (36 + Math.cos(t * 0.9 + i * 1.1) * 20) * perspective * (width < 640 ? 0.72 : 1.55);
        const vioAlpha = (0.06 + 0.18 * (0.5 + 0.5 * Math.cos(t * 1.6 + i * 0.7))) * (1 - depth * 0.22);

        const vGrad = ctx.createLinearGradient(vioX - vioW, y, vioX + vioW, y);
        vGrad.addColorStop(0, "transparent");
        vGrad.addColorStop(0.5, `rgba(171, 77, 255, ${vioAlpha.toFixed(3)})`);
        vGrad.addColorStop(1, "transparent");
        ctx.fillStyle = vGrad;
        ctx.fillRect(vioX - vioW, y + 1, vioW * 2, 1.5 + depth * 3.0);

        // Fine center reef-walk teal highlight ripple
        const midX = width * 0.49 + Math.sin(t * 1.2 + i * 1.4) * (24 + depth * 36);
        const midW = (24 + depth * 56) * (width < 640 ? 0.7 : 1.25);
        ctx.fillStyle = `rgba(96, 165, 250, ${(cyanAlpha * 0.5).toFixed(3)})`;
        ctx.fillRect(midX - midW / 2, y + 0.5, midW, 1 + depth * 1.4);
      }

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

/**
 * Faceted crystal-glass diamond-cut AHV monogram matching the uploaded reference image:
 * Exact finalized geometry (crossbar-free A taller than H, internal H bar only, connected H-V).
 */
function CrystalAhvMark({ restartKey }: { restartKey: number }) {
  const uid = useId().replace(/:/g, "");
  const gradA = `crys-a-${uid}`;
  const gradH = `crys-h-${uid}`;
  const gradV = `crys-v-${uid}`;
  const rimGrad = `crys-rim-${uid}`;
  const clipId = `crys-clip-${uid}`;
  const sheenGrad = `crys-sheen-${uid}`;

  return (
    <svg
      key={restartKey}
      viewBox={AHV_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[104px] w-auto overflow-visible drop-shadow-[0_0_26px_rgba(50,229,255,0.42)] drop-shadow-[0_0_44px_rgba(171,77,255,0.34)] sm:h-[146px] md:h-[180px]"
      role="img"
      aria-label="AHV crystalline 3D monogram"
    >
      <defs>
        <clipPath id={clipId}>
          <polygon points={AHV_SHAPES.aPoly} />
          <polygon points={AHV_SHAPES.hLeftPoly} />
          <polygon points={AHV_SHAPES.hBarPoly} />
          <polygon points={AHV_SHAPES.hRightPoly} />
          <polygon points={AHV_SHAPES.vPoly} />
        </clipPath>

        {/* Icy cyan-blue-violet glass prism gradients matching reference */}
        <linearGradient id={gradA} gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="56" y2="48">
          <stop offset="0%" stopColor="#E0FCFF" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#32E5FF" stopOpacity="0.72" />
          <stop offset="68%" stopColor="#168BFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id={gradH} gradientUnits="userSpaceOnUse" x1="57" y1="11" x2="94" y2="46">
          <stop offset="0%" stopColor="#F0F9FF" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.62" />
          <stop offset="78%" stopColor="#6366F1" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0.86" />
        </linearGradient>

        <linearGradient id={gradV} gradientUnits="userSpaceOnUse" x1="94" y1="11" x2="137" y2="52">
          <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.9" />
          <stop offset="38%" stopColor="#8655FF" stopOpacity="0.66" />
          <stop offset="76%" stopColor="#AB4DFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#F5D0FE" stopOpacity="0.98" />
        </linearGradient>

        <linearGradient id={rimGrad} gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="137" y2="52">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#67E8F9" />
          <stop offset="56%" stopColor="#F0F9FF" />
          <stop offset="82%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#F5D0FE" />
        </linearGradient>

        <linearGradient id={sheenGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base crystalline silhouettes */}
      <polygon points={AHV_SHAPES.aPoly} fill={`url(#${gradA})`} />
      <polygon points={AHV_SHAPES.hLeftPoly} fill={`url(#${gradH})`} />
      <polygon points={AHV_SHAPES.hBarPoly} fill={`url(#${gradH})`} />
      <polygon points={AHV_SHAPES.hRightPoly} fill={`url(#${gradH})`} />
      <polygon points={AHV_SHAPES.vPoly} fill={`url(#${gradV})`} />

      {/* Diamond-cut prismatic bevel facets (internal glass reflections) */}
      <polygon points={AHV_SHAPES.aLeftLit} fill="#FFFFFF" opacity="0.46" />
      <polygon points={AHV_SHAPES.aLeftShade} fill="#03264F" opacity="0.42" />
      <polygon points={AHV_SHAPES.aRightLit} fill="#7EEEFF" opacity="0.34" />
      <polygon points={AHV_SHAPES.aRightShade} fill="#1E1B4B" opacity="0.48" />

      <polygon points={AHV_SHAPES.hLeftLit} fill="#FFFFFF" opacity="0.42" />
      <polygon points={AHV_SHAPES.hLeftShade} fill="#0C1F4A" opacity="0.44" />
      <polygon points={AHV_SHAPES.hBarLit} fill="#E0FCFF" opacity="0.52" />
      <polygon points={AHV_SHAPES.hBarShade} fill="#1E1B4B" opacity="0.46" />
      <polygon points={AHV_SHAPES.hRightLit} fill="#FFFFFF" opacity="0.38" />
      <polygon points={AHV_SHAPES.hRightShade} fill="#2E1065" opacity="0.44" />

      <polygon points={AHV_SHAPES.vLeftLit} fill="#F5D0FE" opacity="0.42" />
      <polygon points={AHV_SHAPES.vLeftShade} fill="#2E1065" opacity="0.44" />
      <polygon points={AHV_SHAPES.vRightLit} fill="#C4B5FD" opacity="0.48" />
      <polygon points={AHV_SHAPES.vRightShade} fill="#1E1B4B" opacity="0.42" />

      {/* Animated light sheen sweeping across crystal facets */}
      <g clipPath={`url(#${clipId})`}>
        <motion.rect
          y="0"
          width="36"
          height="58"
          fill={`url(#${sheenGrad})`}
          initial={{ x: -45 }}
          animate={{ x: 165 }}
          transition={{ duration: 1.05, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.7 }}
          transform="skewX(-18)"
        />
      </g>

      {/* Razor-sharp illuminated crystal outer rim + inner facet ridges */}
      <g stroke={`url(#${rimGrad})`} strokeWidth="0.9" strokeLinejoin="miter" fill="none">
        <polygon points={AHV_SHAPES.aPoly} />
        <polygon points={AHV_SHAPES.hLeftPoly} />
        <polygon points={AHV_SHAPES.hBarPoly} />
        <polygon points={AHV_SHAPES.hRightPoly} />
        <polygon points={AHV_SHAPES.vPoly} />
      </g>
      <path
        d="M12.2 45 L32 10.5 L51.8 45 M61.25 15.2 L61.25 40.8 M65.5 27.8 L85.5 27.8 M89.75 15.2 L89.75 40.8 M98.3 11 L112 45.5 L132.7 11"
        stroke="#FFFFFF"
        strokeOpacity="0.82"
        strokeWidth="0.65"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** 3D character-by-character entrance reveal with reef-walk gradient text */
function ReefWalkReveal3D({
  text,
  baseDelay,
  className,
  reefGradient = false,
  active,
}: {
  text: string;
  baseDelay: number;
  className: string;
  reefGradient?: boolean;
  active: boolean;
}) {
  return (
    <span className={`inline-flex whitespace-nowrap ${className}`} style={{ perspective: "920px" }}>
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className={`inline-block ${reefGradient ? "reef-walk-text" : ""}`}
          style={{ transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, y: 20, z: -60, rotateX: -72 }}
          animate={
            active
              ? { opacity: 1, y: 0, z: 0, rotateX: 0 }
              : { opacity: 0, y: 20, z: -60, rotateX: -72 }
          }
          transition={{
            delay: active ? baseDelay + idx * 0.022 : 0,
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Crystalline AHV Logo Interface modeled directly on Harsha's reference image:
 * - Zero mascot/character inside the logo page
 * - Faceted icy-blue to luminous-violet crystal AHV monogram
 * - Tilted elliptical cyan-to-violet orbital halo ring
 * - Wide geometric 3D letter-by-letter ARIPAKA / HARSHA VARDHAN reveal with reef-walk gradient
 * - Shimmering reef-walk water reflection horizon at the bottom
 */
export function IntroSplash() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [runKey, setRunKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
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
    }, 380);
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
    }, 360);
    timersRef.current.push(t);
  }, [setIntroPhase]);

  const launchSequence = useCallback(() => {
    clearAllTimers();
    setRunKey((k) => k + 1);
    setTilt({ rx: 0, ry: 0 });
    setIntroPhase("logo-animating");
    document.body.style.overflow = "hidden";

    // Snappy 1.5s full reveal keeping every animation intact
    const nameTimer = window.setTimeout(() => {
      setIntroPhase("name-revealing");
    }, 320);

    const readyTimer = window.setTimeout(() => {
      setIntroPhase("ready");
    }, 1050);

    const autoTimer = window.setTimeout(() => {
      enterPortfolio();
    }, 1550);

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

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    setTilt({
      ry: Math.max(-10, Math.min(10, nx * 10)),
      rx: Math.max(-6, Math.min(6, -ny * 6)),
    });
  };

  const visible =
    phase === "logo-animating" ||
    phase === "name-revealing" ||
    phase === "ready" ||
    phase === "entering";
  const exiting = phase === "entering";
  const isReady = phase === "ready";
  const showName = phase === "name-revealing" || isReady || exiting;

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
          onPointerMove={handlePointerMove}
          initial={{ opacity: 1 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 1.04 : 1,
            filter: exiting ? "blur(6px)" : "blur(0px)",
          }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#02050f] px-4 pb-16 [-webkit-tap-highlight-color:transparent] ${
            isReady ? "cursor-pointer" : "cursor-default"
          }`}
        >
          {/* Atmospheric teal-cyan left & royal-violet right nebula mist */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 46% 42% at 24% 46%, rgba(14, 165, 233, 0.28), transparent 68%), radial-gradient(ellipse 46% 42% at 76% 48%, rgba(147, 51, 234, 0.3), transparent 68%), radial-gradient(ellipse 52% 28% at 50% 42%, rgba(50, 229, 255, 0.14), transparent 72%)",
            }}
          />

          {/* Shimmering reef-walk water reflection horizon + twinkling sky stars */}
          <ReefWalkWaterCanvas />

          {/* Center 3D composition: Tilted Orbital Halo + Crystalline AHV + Wide 3D Name */}
          <motion.div
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: "spring", stiffness: 150, damping: 22 }}
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
            className="relative z-10 -mt-12 flex w-full max-w-5xl flex-col items-center sm:-mt-16"
          >
            {/* Animated orbital comet line starting at A and continuously orbiting around AHV */}
            <div className="relative flex items-center justify-center px-4 py-6">
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 820 260"
                fill="none"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[135vw] max-w-[920px] -translate-x-1/2 -translate-y-1/2 overflow-visible sm:w-[92vw]"
              >
                <defs>
                  <linearGradient id="introOrbitBase" x1="0%" y1="65%" x2="100%" y2="35%">
                    <stop offset="0%" stopColor="#32E5FF" stopOpacity="0.16" />
                    <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#AB4DFF" stopOpacity="0.18" />
                  </linearGradient>
                  <linearGradient id="introOrbitComet" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#32E5FF" stopOpacity="0.1" />
                    <stop offset="35%" stopColor="#32E5FF" />
                    <stop offset="68%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#AB4DFF" />
                  </linearGradient>
                  <linearGradient id="introOrbitTrail2" x1="100%" y1="50%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#AB4DFF" stopOpacity="0" />
                    <stop offset="55%" stopColor="#AB4DFF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#32E5FF" stopOpacity="0.95" />
                  </linearGradient>
                  <filter id="orbitGlow" x="-20%" y="-40%" width="140%" height="180%">
                    <feGaussianBlur stdDeviation="4.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <g transform="rotate(-8 410 130)">
                  {/* Subtle continuous guide path */}
                  <ellipse
                    cx="410"
                    cy="130"
                    rx="370"
                    ry="92"
                    stroke="url(#introOrbitBase)"
                    strokeWidth="1.2"
                  />

                  {/* Stage 1: Energy line starting near A drawing quickly around the full orbit */}
                  <motion.path
                    d="M 40 130 A 370 92 0 1 1 780 130 A 370 92 0 1 1 40 130"
                    stroke="url(#introOrbitComet)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    filter="url(#orbitGlow)"
                    initial={{ pathLength: 0, opacity: 1 }}
                    animate={{ pathLength: 1, opacity: [1, 1, 0.25] }}
                    transition={{
                      pathLength: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.78, times: [0, 0.7, 1] },
                    }}
                  />

                  {/* Stage 2: Continuous glowing primary orbital comet beam sweeping endlessly around AHV */}
                  <motion.path
                    d="M 40 130 A 370 92 0 1 1 780 130 A 370 92 0 1 1 40 130"
                    pathLength={1000}
                    stroke="url(#introOrbitComet)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="280 720"
                    filter="url(#orbitGlow)"
                    className="animate-orbit-comet"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.22, duration: 0.28 }}
                  />

                  {/* Secondary softer counter-orbiting violet-to-cyan streak */}
                  <motion.path
                    d="M 40 130 A 370 92 0 1 1 780 130 A 370 92 0 1 1 40 130"
                    pathLength={1000}
                    stroke="url(#introOrbitTrail2)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeDasharray="175 825"
                    className="animate-orbit-comet-slow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.78 }}
                    transition={{ delay: 0.35, duration: 0.28 }}
                  />

                  {/* Bright travelling comet-head spark starting at A (left edge) */}
                  <circle r="5" fill="#FFFFFF" filter="url(#orbitGlow)">
                    <animateMotion
                      dur="2s"
                      repeatCount="indefinite"
                      path="M 40 130 A 370 92 0 1 1 780 130 A 370 92 0 1 1 40 130"
                    />
                  </circle>
                  <circle r="3.2" fill="#32E5FF" opacity="0.9">
                    <animateMotion
                      dur="2s"
                      begin="0.04s"
                      repeatCount="indefinite"
                      path="M 40 130 A 370 92 0 1 1 780 130 A 370 92 0 1 1 40 130"
                    />
                  </circle>
                </g>
              </motion.svg>

              {/* Faceted crystalline 3D AHV monogram (NO character inside logo page!) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, z: -90, rotateX: 18 }}
                animate={{ opacity: 1, scale: 1, z: 40, rotateX: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative z-10"
              >
                <CrystalAhvMark restartKey={runKey} />
              </motion.div>
            </div>

            {/* Wide geometric 3D letter-by-letter ARIPAKA / HARSHA VARDHAN reveal with reef-walk gradient */}
            <div className="mt-4 flex flex-col items-center gap-2 text-center sm:mt-5 sm:gap-2.5">
              <ReefWalkReveal3D
                text="ARIPAKA"
                baseDelay={0.02}
                active={showName}
                className="font-intro-wide text-[clamp(0.72rem,1.55vw,1.2rem)] font-normal uppercase tracking-[0.42em] text-[#e2f4ff] sm:tracking-[0.52em]"
              />
              <p className="font-intro-wide text-[clamp(1.1rem,3.1vw,2.6rem)] font-bold uppercase tracking-[0.14em] sm:tracking-[0.24em]">
                <ReefWalkReveal3D
                  text="HARSHA VARDHAN"
                  baseDelay={0.12}
                  active={showName}
                  reefGradient
                  className=""
                />
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
