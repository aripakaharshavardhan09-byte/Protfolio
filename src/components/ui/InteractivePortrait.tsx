"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const GlobeBehindPortrait = dynamic(
  () =>
    import("@/components/scenes/GlobeBehindPortrait").then(
      (m) => m.GlobeBehindPortrait,
    ),
  { ssr: false },
);

const RobotCompanion = dynamic(
  () =>
    import("@/components/scenes/RobotCompanion").then(
      (m) => m.RobotCompanion,
    ),
  { ssr: false },
);

interface EnergyBurst {
  id: number;
  x: number; // % inside portrait box
  y: number;
  particles: Array<{
    dx: number;
    dy: number;
    size: number;
    color: string;
    delay: number;
  }>;
}

export function InteractivePortrait() {
  const { motionEnabled } = usePreferences();
  const [failed, setFailed] = useState(false);
  const [bursts, setBursts] = useState<EnergyBurst[]>([]);
  const [glowFlash, setGlowFlash] = useState(false);
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const triggerEnergy = useCallback(
    (xPct: number, yPct: number) => {
      if (!motionEnabled) return;

      const id = ++idRef.current;
      // Keep particles around perimeter & away from obscuring the face heavily
      const palette = [
        "rgba(34,211,238,0.72)",
        "rgba(139,92,246,0.72)",
        "rgba(203,213,225,0.65)",
      ];
      const particles = Array.from({ length: 12 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 12 + (i % 2 === 0 ? 0.14 : -0.14);
        const radius = 58 + (i % 3) * 34;
        return {
          dx: Math.cos(angle) * radius,
          dy: Math.sin(angle) * radius - 22,
          size: 7 + (i % 4) * 4,
          color: palette[i % palette.length],
          delay: (i % 3) * 35,
        };
      });

      setBursts((prev) => [...prev.slice(-2), { id, x: xPct, y: yPct, particles }]);
      setGlowFlash(true);

      const flashTimer = window.setTimeout(() => setGlowFlash(false), 480);
      const cleanupTimer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 1050);
      timersRef.current.push(flashTimer, cleanupTimer);
    },
    [motionEnabled],
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const yPct = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    triggerEnergy(xPct, yPct);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerEnergy(50, 62);
    }
  };

  const versionSuffix = portfolio.profile.photo.updatedAt
    ? `?v=${portfolio.profile.photo.updatedAt}`
    : "";
  const rawCutout = portfolio.profile.photo.cutoutSrc ?? portfolio.profile.photo.src;
  const cutoutSrc = rawCutout ? `${rawCutout}${versionSuffix}` : null;

  return (
    <div className="relative flex w-full max-w-[330px] flex-col items-center justify-end sm:max-w-[430px] lg:max-w-[490px]">
      {/* Enlarged centered wireframe AI globe + hex/octa geometric cage directly behind portrait */}
      <GlobeBehindPortrait />

      {/* Atmospheric violet/cyan illumination behind portrait (brief subtle pulse on interaction) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[48%] z-0 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[105px] transition-opacity duration-500 sm:h-[460px] sm:w-[460px] ${
          glowFlash ? "opacity-100" : "opacity-80"
        }`}
        style={{
          background: glowFlash
            ? "radial-gradient(circle, rgba(34,211,238,0.42) 0%, rgba(139,92,246,0.34) 44%, rgba(59,130,246,0.18) 72%, transparent 100%)"
            : "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(59,130,246,0.18) 44%, rgba(34,211,238,0.14) 72%, transparent 100%)",
        }}
      />

      {/* Completely stationary frameless cutout portrait with custom energy ripple & bubbles */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`${portfolio.profile.photo.alt} — tap or click for ambient energy ripple`}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        className="relative z-10 aspect-[833/1200] w-full cursor-pointer touch-manipulation select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
      >
        {cutoutSrc && !failed ? (
          <Image
            src={cutoutSrc}
            alt={portfolio.profile.photo.alt}
            fill
            priority
            draggable={false}
            onError={() => setFailed(true)}
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 430px, 490px"
            className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_26px_rgba(139,92,246,0.3)] drop-shadow-[0_0_52px_rgba(34,211,238,0.14)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-name text-6xl font-bold tracking-[0.14em] text-[var(--violet)]">
              {portfolio.profile.photo.fallbackInitials}
            </span>
          </div>
        )}

        {/* Custom energy ripple & translucent bubble particles (above backdrop, never distorts face) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          {bursts.map((burst) => (
            <div
              key={burst.id}
              className="absolute"
              style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
            >
              {/* Soft 3D expanding energy ripple ring */}
              <span className="ahv-energy-ripple absolute left-0 top-0 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#22d3ee]/80 shadow-[0_0_24px_rgba(34,211,238,0.45),inset_0_0_16px_rgba(139,92,246,0.32)]" />
              <span
                className="ahv-energy-ripple absolute left-0 top-0 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8b5cf6]/70"
                style={{ animationDelay: "120ms" }}
              />

              {/* Translucent bubble-like particles drifting outward & upward */}
              {burst.particles.map((p, i) => (
                <span
                  key={i}
                  className="ahv-energy-particle absolute left-0 top-0 rounded-full border border-white/40 backdrop-blur-[2px]"
                  style={
                    {
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), ${p.color} 55%, transparent 100%)`,
                      boxShadow: `0 0 10px ${p.color}`,
                      animationDelay: `${p.delay}ms`,
                      "--tx": `${p.dx}px`,
                      "--ty": `${p.dy}px`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Live Interactive 3D AI Robot Companion alongside the portrait circle (never blocks face!) */}
      <div className="absolute -bottom-3 -left-2 z-20 sm:bottom-2 sm:-left-10 lg:-left-14">
        <RobotCompanion />
      </div>
    </div>
  );
}
