"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const glowRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const coreDotRef = useRef<HTMLDivElement>(null);
  const clickPulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    const outerRing = outerRingRef.current;
    const coreDot = coreDotRef.current;
    const clickPulse = clickPulseRef.current;
    if (!glow || !outerRing || !coreDot || !clickPulse) return;

    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let vx = 0;
    let vy = 0;
    let angle = 0;
    let hovering = false;
    let pressing = false;
    let initialized = false;
    let rafId = 0;

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      vx += (dx - vx) * 0.24;
      vy += (dy - vy) * 0.24;
      cx += dx * 0.18;
      cy += dy * 0.18;
      angle += hovering ? 1.8 : 0.7;

      const tiltY = Math.max(-26, Math.min(26, vx * 0.85));
      const tiltX = Math.max(-26, Math.min(26, -vy * 0.85));
      const ringScale = pressing ? 0.76 : hovering ? 1.32 : 1;

      glow.style.transform = `translate3d(${cx - 140}px, ${cy - 140}px, 0)`;
      coreDot.style.transform = `translate3d(${tx - 3.5}px, ${ty - 3.5}px, 0) scale(${pressing ? 1.5 : hovering ? 0.7 : 1})`;
      // Compact 36x36 3D tilted orbital circle (no square!)
      outerRing.style.transform = `translate3d(${cx - 18}px, ${cy - 18}px, 0) perspective(380px) rotateX(${tiltX + 24}deg) rotateY(${tiltY}deg) rotateZ(${angle * 0.65}deg) scale(${ringScale})`;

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
      outerRing.style.opacity = "1";
      coreDot.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      hovering = Boolean(
        target?.closest("a, button, [role='button'], [role='menuitem'], input, select"),
      );
      outerRing.style.borderColor = hovering
        ? "rgba(34,211,238,0.9)"
        : "rgba(139,92,246,0.72)";
      outerRing.style.boxShadow = hovering
        ? "0 0 18px rgba(34,211,238,0.45), inset 0 0 8px rgba(139,92,246,0.28)"
        : "0 0 14px rgba(139,92,246,0.34), inset 0 0 8px rgba(34,211,238,0.18)";
    };

    const onDown = () => {
      pressing = true;
      clickPulse.style.transition = "none";
      clickPulse.style.opacity = "0.72";
      clickPulse.style.transform = `translate3d(${tx - 18}px, ${ty - 18}px, 0) scale(0.4)`;
      requestAnimationFrame(() => {
        clickPulse.style.transition =
          "transform 480ms cubic-bezier(0.22,1,0.36,1), opacity 480ms ease-out";
        clickPulse.style.opacity = "0";
        clickPulse.style.transform = `translate3d(${tx - 18}px, ${ty - 18}px, 0) scale(2.0)`;
      });
    };

    const onUp = () => {
      pressing = false;
    };

    const onLeave = () => {
      glow.style.opacity = "0";
      outerRing.style.opacity = "0";
      coreDot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <>
      {/* Soft ambient trailing aura */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[1] h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(34,211,238,0.06) 42%, transparent 72%)",
          willChange: "transform",
        }}
      />

      {/* Compact 36x36 3D orbital circle ring (square completely removed) */}
      <div
        ref={outerRingRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border-[1.75px] border-[#8b5cf6]/72 opacity-0 transition-[opacity,border-color,box-shadow] duration-200"
        style={{
          willChange: "transform",
          transformStyle: "preserve-3d",
          boxShadow:
            "0 0 14px rgba(139,92,246,0.34), inset 0 0 8px rgba(34,211,238,0.18)",
        }}
      >
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]" />
      </div>

      {/* Crisp metallic core tracking dot */}
      <div
        ref={coreDotRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[91] h-[7px] w-[7px] rounded-full bg-[#f8fafc] opacity-0 shadow-[0_0_8px_#22d3ee,0_0_14px_#8b5cf6] transition-opacity duration-200"
        style={{ willChange: "transform" }}
      />

      {/* Expanding circular click pulse */}
      <div
        ref={clickPulseRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[89] h-9 w-9 rounded-full border border-[#22d3ee]/75 opacity-0 shadow-[0_0_14px_rgba(34,211,238,0.42)]"
        style={{ willChange: "transform, opacity" }}
      />
    </>
  );
}
