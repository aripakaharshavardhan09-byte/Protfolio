"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  strong?: boolean;
  radiusClassName?: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function GlassSurface({
  children,
  className = "",
  interactive = false,
  radiusClassName = "rounded-[24px]",
}: GlassSurfaceProps) {
  const { motionEnabled } = usePreferences();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 30, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextRipple = useRef(1);

  const allowTilt = interactive && motionEnabled;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !interactive) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100, active: true });
    if (allowTilt && e.pointerType === "mouse") {
      setTilt((p) => ({
        ...p,
        ry: (px - 0.5) * 6,
        rx: (0.5 - py) * 6,
      }));
    }
  };

  const handlePointerLeave = () => {
    setSpot((p) => ({ ...p, active: false }));
    setTilt({ rx: 0, ry: 0, pressed: false });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !motionEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = nextRipple.current++;
    setRipples((prev) => [
      ...prev.slice(-2),
      {
        id,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: Math.max(rect.width, rect.height) * 0.55,
      },
    ]);
    setTilt((p) => ({ ...p, pressed: true }));
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 640);
  };

  const handlePointerUp = () => {
    if (interactive) setTilt((p) => ({ ...p, pressed: false }));
  };

  const transformStyle = allowTilt
    ? tilt.pressed
      ? `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(0.985)`
      : spot.active
        ? `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.012)`
        : "perspective(960px) rotateX(0deg) rotateY(0deg) scale(1)"
    : undefined;

  return (
    <div
      ref={ref}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onPointerLeave={interactive ? handlePointerLeave : undefined}
      onPointerDown={interactive ? handlePointerDown : undefined}
      onPointerUp={interactive ? handlePointerUp : undefined}
      style={{
        transform: transformStyle,
        transition: allowTilt
          ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms ease"
          : undefined,
      }}
      className={`glass-panel relative overflow-hidden ${radiusClassName} ${
        interactive ? "hover:border-[var(--glass-rim-strong)]" : ""
      } ${className}`}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--glass-highlight), transparent 62%)`,
          }}
        />
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="glass-ripple pointer-events-none absolute rounded-full bg-[var(--violet)]/20"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
