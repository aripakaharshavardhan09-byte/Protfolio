"use client";

import Image from "next/image";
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

/** Animated moving particles & pulsing dot-matrix wave backdrop for the logo interface */
function IntroParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    const colors = ["#32e5ff", "#168bff", "#8655ff", "#ab4dff", "#f4f7ff"];
    const particleCount = width < 640 ? 48 : 88;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2 + Math.random() * 0.5,
      radius: 90 + Math.random() * Math.max(width, height) * 0.44,
      speed: (0.0012 + Math.random() * 0.0028) * (Math.random() > 0.5 ? 1 : -1),
      size: 1.2 + Math.random() * 2.4,
      twinkle: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
    }));

    const spacing = width < 640 ? 40 : 48;
    let rafId = 0;

    const draw = (time: number) => {
      const cx = width / 2;
      const cy = height * 0.44;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing + spacing * 0.5;
          const y = r * spacing + spacing * 0.5;
          const dist = Math.hypot(x - cx, y - cy);
          const wave = Math.sin(dist * 0.016 - time * 0.0026);
          if (wave < -0.25) continue;

          const t = x / Math.max(width, 1);
          const color = t < 0.36 ? "#32e5ff" : t < 0.66 ? "#168bff" : "#ab4dff";
          const alpha =
            Math.max(0, (wave + 0.25) * 0.16) *
            Math.max(0.18, 1 - dist / (Math.max(width, height) * 0.72));
          const rad = 1.1 + (wave + 0.25) * 0.9;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * p.radius;
        const py = cy + Math.sin(p.angle) * p.radius * 0.68;
        const alpha = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(time * 0.0024 + p.twinkle));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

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

      <g opacity="0.22" fill="#f4f7ff">
        <polygon points={AHV_SHAPES.aPoly} />
        <polygon points={AHV_SHAPES.hLeftPoly} />
        <polygon points={AHV_SHAPES.hBarPoly} />
        <polygon points={AHV_SHAPES.hRightPoly} />
        <polygon points={AHV_SHAPES.vPoly} />
      </g>

      <g clipPath={`url(#${clipId})`}>
        <g className="ahv-water-rise">
          {/* Oversized double-crest liquid fill so A apex, H pillars & V tip fill 100% completely */}
          <path
            className="ahv-water-wave"
            d="M0 10 Q18 0 36 10 T72 10 T108 10 T144 10 T180 10 T216 10 T252 10 T288 10 L288 130 L0 130 Z"
            fill={`url(#${gradId})`}
          />
          <path
            className="ahv-water-wave"
            d="M0 13 Q18 4 36 13 T72 13 T108 13 T144 13 T180 13 T216 13 T252 13 T288 13 L288 130 L0 130 Z"
            fill="#ffffff"
            opacity="0.24"
          />
        </g>
      </g>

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

/** 3D character-by-character entrance reveal word */
function RevealWord3D({
  text,
  baseDelay,
  className,
  faceClass,
  active,
}: {
  text: string;
  baseDelay: number;
  className: string;
  faceClass?: string;
  active: boolean;
}) {
  return (
    <span className={`inline-flex whitespace-nowrap ${className}`} style={{ perspective: "900px" }}>
      {Array.from(text).map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className="relative inline-block"
          style={{ transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, y: 24, z: -80, rotateX: -68 }}
          animate={
            active
              ? { opacity: 1, y: 0, z: 0, rotateX: 0 }
              : { opacity: 0, y: 24, z: -80, rotateX: -68 }
          }
          transition={{
            delay: active ? baseDelay + idx * 0.035 : 0,
            duration: 0.48,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {faceClass ? (
            <>
              <span aria-hidden="true" className="hero-3d-extrude pointer-events-none block select-none">
                {char === " " ? "\u00A0" : char}
              </span>
              <span className={`${faceClass} absolute inset-0 block`}>
                {char === " " ? "\u00A0" : char}
              </span>
            </>
          ) : char === " " ? (
            "\u00A0"
          ) : (
            char
          )}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Aurora Ring + Water-Fill AHV Logo Interface with 3D motion, micro-interactions,
 * moving particles, pulsing dot-matrix waves, and 3D letter-by-letter entrance reveal.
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
    setTilt({ rx: 0, ry: 0 });
    setIntroPhase("logo-animating");
    document.body.style.overflow = "hidden";

    const nameTimer = window.setTimeout(() => {
      setIntroPhase("name-revealing");
    }, 1050);

    const readyTimer = window.setTimeout(() => {
      setIntroPhase("ready");
    }, 2350);

    const autoTimer = window.setTimeout(() => {
      enterPortfolio();
    }, 4200);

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
      ry: Math.max(-14, Math.min(14, nx * 14)),
      rx: Math.max(-10, Math.min(10, -ny * 10)),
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
            scale: exiting ? 1.05 : 1,
            filter: exiting ? "blur(6px)" : "blur(0px)",
          }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[120] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#030611]/95 px-5 backdrop-blur-2xl [-webkit-tap-highlight-color:transparent] ${
            isReady ? "cursor-pointer" : "cursor-default"
          }`}
        >
          {/* Moving particles & pulsing dot-matrix wave backdrop */}
          <IntroParticlesCanvas />

          {/* Subtle silk atmospheric waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[15%] top-[24%] h-[32vh] -rotate-[8deg] opacity-32 blur-[70px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(50,229,255,0.45) 26%, rgba(22,139,255,0.4) 50%, rgba(171,77,255,0.48) 76%, transparent 100%)",
            }}
          />

          {/* 3D tilted Aurora Ring + Water-Fill AHV Medallion + Animated 3D Mascot Reveal */}
          <div className="relative z-10 flex items-center justify-center" style={{ perspective: "1100px" }}>
            {/* Expressive waving 3D mascot emerging subtly in depth behind/beside the Aurora Ring */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: 40, y: 26, scale: 0.72, rotateY: -26 }}
              animate={{
                opacity: exiting ? 0 : 0.92,
                x: 0,
                y: [0, -8, 0],
                scale: 1,
                rotateY: -8,
              }}
              transition={{
                opacity: { duration: 0.75, delay: 0.25 },
                x: { duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                rotateY: { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute -right-12 -top-10 hidden h-[175px] w-[145px] sm:-right-28 sm:-top-8 sm:block md:-right-36 md:h-[210px] md:w-[175px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src="/images/developer-character.webp"
                alt=""
                fill
                priority
                sizes="175px"
                className="object-contain drop-shadow-[0_0_26px_rgba(50,229,255,0.42)] drop-shadow-[0_0_38px_rgba(171,77,255,0.36)]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 66% 74% at 50% 46%, #000 48%, transparent 96%)",
                  maskImage:
                    "radial-gradient(ellipse 66% 74% at 50% 46%, #000 48%, transparent 96%)",
                }}
              />
            </motion.div>

            {/* Mobile compact mascot peek neatly above the Aurora Ring */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 20, scale: 0.78 }}
              animate={{ opacity: exiting ? 0 : 0.95, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -top-24 left-1/2 h-[108px] w-[92px] -translate-x-1/2 sm:hidden"
            >
              <Image
                src="/images/developer-character.webp"
                alt=""
                fill
                priority
                sizes="92px"
                className="object-contain drop-shadow-[0_0_22px_rgba(50,229,255,0.45)]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 66% 74% at 50% 46%, #000 48%, transparent 96%)",
                  maskImage:
                    "radial-gradient(ellipse 66% 74% at 50% 46%, #000 48%, transparent 96%)",
                }}
              />
            </motion.div>

            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry,
              }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[300px] sm:w-[300px]"
            >
              <div
                aria-hidden="true"
                className="animate-aurora-spin absolute inset-0 rounded-full blur-[16px] opacity-88"
                style={{
                  background:
                    "conic-gradient(from 0deg, #32e5ff, #168bff, #8655ff, #ab4dff, transparent 58%, #32e5ff)",
                }}
              />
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
              <div className="absolute inset-[14px] rounded-full bg-[#050918]/86 backdrop-blur-xl shadow-[inset_0_0_40px_rgba(50,229,255,0.14)]" />

              {/* Forward-depth water-fill AHV monogram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.78, rotateY: -22 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: "translateZ(36px)" }}
                className="relative z-10 px-4"
              >
                <WaterFillAhvMark restartKey={runKey} />
              </motion.div>
            </motion.div>
          </div>

          {/* 3D letter-by-letter entrance reveal using exact homepage typography */}
          <motion.div
            animate={{
              rotateX: tilt.rx * 0.45,
              rotateY: tilt.ry * 0.45,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 22 }}
            className="relative z-10 mt-8 flex flex-col items-center text-center"
            style={{ perspective: "960px", transformStyle: "preserve-3d" }}
          >
            <RevealWord3D
              text="ARIPAKA"
              baseDelay={0.05}
              active={showName}
              className="font-aripaka mb-1.5 text-[clamp(1rem,1.9vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-[#f4f7ff]"
            />

            <p className="font-name text-[clamp(1.65rem,4.6vw,3.85rem)] font-black uppercase tracking-[-0.025em]">
              <RevealWord3D
                text="HARSHA VARDHAN"
                baseDelay={0.22}
                active={showName}
                className=""
                faceClass="hero-liquid-face"
              />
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
                transition={{ duration: isReady ? 1.8 : 0.25, ease: "linear" }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#32e5ff] via-[#168bff] to-[#ab4dff] shadow-[0_0_16px_rgba(50,229,255,0.85)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
