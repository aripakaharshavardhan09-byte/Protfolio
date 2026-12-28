"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

/** Sleek minimal precision ring cursor matching the approved V5 cyan-violet palette */
export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!glow || !ring || !dot) return;

    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let hovering = false;
    let initialized = false;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      glow.style.transform = `translate3d(${cx - 120}px, ${cy - 120}px, 0)`;
      ring.style.transform = `translate3d(${cx - 16}px, ${cy - 16}px, 0) scale(${hovering ? 1.45 : 1})`;
      dot.style.transform = `translate3d(${tx - 3}px, ${ty - 3}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!initialized) {
        cx = tx;
        cy = ty;
        initialized = true;
      }
      glow.style.opacity = "1";
      ring.style.opacity = "1";
      dot.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      hovering = Boolean(
        target?.closest("a, button, [role='button'], input, select, textarea"),
      );
      ring.style.borderColor = hovering ? "#38dfff" : "rgba(168,85,247,0.72)";
    };

    const onLeave = () => {
      glow.style.opacity = "0";
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[1] h-[240px] w-[240px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(56,223,255,0.11) 0%, rgba(147,51,234,0.06) 44%, transparent 72%)",
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border-[1.5px] border-[#a855f7]/70 opacity-0 transition-[opacity,border-color] duration-200"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-[#38dfff] opacity-0 shadow-[0_0_8px_#38dfff] transition-opacity duration-200"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
