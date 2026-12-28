"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface NavEyesProps {
  targetX?: number | null;
  targetY?: number | null;
}

/**
 * Sleek futuristic digital eyes inside the navbar that track the visitor's
 * pointer and glance toward whichever navigation link is hovered.
 */
export function NavEyes({ targetX = null, targetY = null }: NavEyesProps) {
  const { motionEnabled } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (!motionEnabled) return;

    const aimAt = (px: number, py: number) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 4.2;
      const strength = Math.min(1, dist / 240);
      setPupil({
        x: (dx / dist) * maxOffset * strength,
        y: (dy / dist) * maxOffset * 0.72 * strength,
      });
    };

    if (targetX !== null && targetY !== null) {
      aimAt(targetX, targetY);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      aimAt(e.clientX, e.clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [motionEnabled, targetX, targetY]);

  useEffect(() => {
    if (!motionEnabled) return;
    let blinkTimeout: number;
    const scheduleBlink = () => {
      blinkTimeout = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 150);
        scheduleBlink();
      }, 2800 + Math.random() * 3400);
    };
    scheduleBlink();
    return () => window.clearTimeout(blinkTimeout);
  }, [motionEnabled]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      title="Eyes follow you"
      className="glow-box-border hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 sm:inline-flex"
    >
      {[0, 1].map((idx) => (
        <span
          key={idx}
          className="relative flex h-4 w-5 items-center justify-center overflow-hidden rounded-full bg-[#040713] shadow-[inset_0_0_8px_rgba(50,229,255,0.28)]"
          style={{
            transform: blink ? "scaleY(0.14)" : "scaleY(1)",
            transition: "transform 110ms ease-in-out",
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              background:
                idx === 0
                  ? "radial-gradient(circle at 35% 35%, #ffffff 0%, #32e5ff 45%, #168bff 100%)"
                  : "radial-gradient(circle at 35% 35%, #ffffff 0%, #c084fc 45%, #8655ff 100%)",
              boxShadow:
                idx === 0
                  ? "0 0 8px rgba(50,229,255,0.9)"
                  : "0 0 8px rgba(171,77,255,0.9)",
              transform: `translate3d(${pupil.x}px, ${pupil.y}px, 0)`,
              transition: "transform 95ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </span>
      ))}
    </div>
  );
}
