"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { portfolio } from "@/lib/portfolio";

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  dx: number;
  dy: number;
  scale: number;
  duration: number;
  tone: "violet" | "cyan" | "silver";
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function InteractivePortrait() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnBurst = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(24, Math.min(rect.width - 24, clientX - rect.left));
    const y = Math.max(24, Math.min(rect.height - 24, clientY - rect.top));

    const rippleId = nextId.current++;
    setRipples((prev) => [...prev.slice(-2), { id: rippleId, x, y }]);
    const rippleTimer = window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 780);
    timersRef.current.push(rippleTimer);

    const tones: Array<Bubble["tone"]> = ["violet", "cyan", "silver"];
    const count = 11;
    const batch: Bubble[] = [];
    const batchIds: number[] = [];

    for (let i = 0; i < count; i++) {
      const id = nextId.current++;
      batchIds.push(id);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spread = 46 + Math.random() * 76;
      batch.push({
        id,
        x,
        y,
        size: 14 + Math.random() * 24,
        dx: Math.cos(angle) * spread,
        dy: -55 - Math.random() * 105 + Math.sin(angle) * 28,
        scale: 0.9 + Math.random() * 0.5,
        duration: 900 + Math.random() * 480,
        tone: tones[i % tones.length],
      });
    }

    setBubbles((prev) => [...prev.slice(-24), ...batch]);

    const bubbleTimer = window.setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => !batchIds.includes(b.id)));
    }, 1500);
    timersRef.current.push(bubbleTimer);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    spawnBurst(event.clientX, event.clientY);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        spawnBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.62);
      }
    }
  };

  const cutoutSrc = portfolio.profile.photo.cutoutSrc ?? portfolio.profile.photo.src;

  const toneGradient: Record<Bubble["tone"], string> = {
    violet:
      "radial-gradient(circle at 32% 28%, rgba(248,250,252,0.72) 0%, rgba(139,92,246,0.34) 36%, rgba(139,92,246,0.08) 72%, rgba(255,255,255,0.28) 100%)",
    cyan:
      "radial-gradient(circle at 32% 28%, rgba(248,250,252,0.74) 0%, rgba(34,211,238,0.34) 36%, rgba(34,211,238,0.08) 72%, rgba(255,255,255,0.26) 100%)",
    silver:
      "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.8) 0%, rgba(192,192,192,0.3) 38%, rgba(148,163,184,0.08) 74%, rgba(248,250,252,0.3) 100%)",
  };

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Portrait of Aripaka Harsha Vardhan — click or tap to release translucent bubbles"
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className="relative flex w-full max-w-[430px] cursor-pointer select-none justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)] sm:max-w-[470px] lg:max-w-[500px]"
    >
      {/* Static soft ambient violet/cyan aura behind silhouette (NO frame, NO motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] sm:h-[440px] sm:w-[440px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.36) 0%, rgba(59,130,246,0.2) 44%, rgba(34,211,238,0.14) 72%, transparent 100%)",
        }}
      />

      {/* Completely stationary frameless cutout portrait */}
      <div className="relative z-10 aspect-[833/1200] w-full">
        {cutoutSrc && (
          <Image
            src={cutoutSrc}
            alt={portfolio.profile.photo.alt}
            fill
            priority
            draggable={false}
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 460px, 500px"
            className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_24px_rgba(139,92,246,0.3)] drop-shadow-[0_0_48px_rgba(34,211,238,0.14)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
            }}
          />
        )}
      </div>

      {/* Tap/Click ripple rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-visible">
        {ripples.map((r) => (
          <span
            key={r.id}
            className="ahv-tap-ripple absolute h-24 w-24 rounded-full border border-[var(--cyan)]/60 shadow-[0_0_18px_rgba(139,92,246,0.35)]"
            style={{ left: r.x, top: r.y }}
          />
        ))}

        {/* Translucent 3D-shaded bubbles radiating gently outward and upward */}
        {bubbles.map((b) => (
          <span
            key={b.id}
            className="ahv-bubble absolute rounded-full border border-white/40 backdrop-blur-[2px]"
            style={
              {
                left: b.x,
                top: b.y,
                width: b.size,
                height: b.size,
                background: toneGradient[b.tone],
                boxShadow:
                  "inset 0 2px 4px rgba(255,255,255,0.45), 0 4px 14px rgba(139,92,246,0.22)",
                "--bx": `${b.dx}px`,
                "--by": `${b.dy}px`,
                "--bs": b.scale,
                "--bd": `${b.duration}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
