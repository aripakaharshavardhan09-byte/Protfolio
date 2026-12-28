"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface NavEyesProps {
  targetX?: number | null;
  targetY?: number | null;
}

/**
 * Upgraded expressive AI visor eyes inside the navbar:
 * - Sculpted glowing capsule eye slits (replaces circular dots)
 * - Tracks mouse cursor + hovered navigation links smoothly
 * - Happy crescent squint when hovering links or the visor itself
 * - Natural idle scanning glance + periodic double-blink
 */
export function NavEyes({ targetX = null, targetY = null }: NavEyesProps) {
  const { motionEnabled } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMoveRef = useRef<number>(0);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isHappy = hovered || targetX !== null;

  useEffect(() => {
    if (!motionEnabled) return;
    lastMoveRef.current = Date.now();

    const aimAt = (px: number, py: number) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 220);
      setGaze({
        x: (dx / dist) * 3.8 * strength,
        y: (dy / dist) * 2.4 * strength,
      });
    };

    if (targetX !== null && targetY !== null) {
      aimAt(targetX, targetY);
      lastMoveRef.current = Date.now();
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastMoveRef.current = Date.now();
      aimAt(e.clientX, e.clientY);
    };

    // Subtle idle glance when mouse rests
    const idleInterval = window.setInterval(() => {
      if (Date.now() - lastMoveRef.current > 3200) {
        const angle = Math.random() * Math.PI * 2;
        setGaze({ x: Math.cos(angle) * 2.8, y: Math.sin(angle) * 1.1 });
      }
    }, 2400);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearInterval(idleInterval);
    };
  }, [motionEnabled, targetX, targetY]);

  useEffect(() => {
    if (!motionEnabled) return;
    let blinkTimer: number;
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => {
          setBlink(false);
          // Occasional natural double-blink
          if (Math.random() > 0.65) {
            window.setTimeout(() => {
              setBlink(true);
              window.setTimeout(() => setBlink(false), 110);
            }, 140);
          }
        }, 125);
        scheduleBlink();
      }, 2800 + Math.random() * 3000);
    };
    scheduleBlink();
    return () => window.clearTimeout(blinkTimer);
  }, [motionEnabled]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden="true"
      title="AHV Vision"
      className="glow-box-border hidden items-center gap-2 rounded-full bg-[#040814]/90 px-3 py-1.5 sm:inline-flex"
    >
      {[0, 1].map((idx) => {
        const colorA = idx === 0 ? "#32e5ff" : "#8655ff";
        const colorB = idx === 0 ? "#168bff" : "#ab4dff";
        const glow = idx === 0 ? "rgba(50,229,255,0.85)" : "rgba(171,77,255,0.85)";
        const scaleY = blink ? 0.12 : isHappy ? 0.68 : 1;

        return (
          <span
            key={idx}
            className="relative flex h-3.5 w-4 items-center justify-center"
            style={{
              transform: `translate3d(${gaze.x}px, ${gaze.y}px, 0) scaleY(${scaleY})`,
              transition: "transform 130ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {isHappy && !blink ? (
              <svg viewBox="0 0 20 12" className="h-3 w-4 overflow-visible" fill="none">
                <path
                  d="M2 9.5 Q10 0.5 18 9.5"
                  stroke={colorA}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 6px ${glow})` }}
                />
              </svg>
            ) : (
              <span
                className="block h-3.5 w-2.5 rounded-full"
                style={{
                  background: `linear-gradient(180deg, #f4f7ff 0%, ${colorA} 38%, ${colorB} 100%)`,
                  boxShadow: `0 0 10px ${glow}, inset 0 1px 2px rgba(255,255,255,0.9)`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
