"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

/**
 * Sleek minimal precision cursor:
 * Small glowing cyan center dot + single thin violet outline ring.
 * No star particle trail. Native cursor preserved on inputs, disabled on touch devices.
 */
export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let hovering = false;
    let inInput = false;
    let initialized = false;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.24;
      cy += (ty - cy) * 0.24;
      ring.style.transform = `translate3d(${cx - 14}px, ${cy - 14}px, 0) scale(${hovering ? 1.4 : 1})`;
      dot.style.transform = `translate3d(${tx - 2.5}px, ${ty - 2.5}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!initialized) {
        cx = tx;
        cy = ty;
        initialized = true;
      }

      const target = e.target as HTMLElement | null;
      inInput = Boolean(target?.closest("input, textarea, select, [contenteditable='true']"));
      hovering = !inInput && Boolean(target?.closest("a, button, [role='button']"));

      ring.style.opacity = inInput ? "0" : "1";
      dot.style.opacity = inInput ? "0" : "1";
      ring.style.borderColor = hovering ? "#32e5ff" : "rgba(134,85,255,0.72)";
    };

    const onLeave = () => {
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
        ref={ringRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-7 w-7 rounded-full border-[1.25px] border-[#8655ff]/70 opacity-0 transition-[opacity,border-color] duration-150"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[91] h-[5px] w-[5px] rounded-full bg-[#32e5ff] opacity-0 shadow-[0_0_8px_rgba(50,229,255,0.9)] transition-opacity duration-150"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
