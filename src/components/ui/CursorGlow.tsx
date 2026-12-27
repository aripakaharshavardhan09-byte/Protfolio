"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const glowRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);
  const coreDotRef = useRef<HTMLDivElement>(null);
  const clickPulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    const outerRing = outerRingRef.current;
    const shape = shapeRef.current;
    const coreDot = coreDotRef.current;
    const clickPulse = clickPulseRef.current;
    if (!glow || !outerRing || !shape || !coreDot || !clickPulse) return;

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
      vx += (dx - vx) * 0.25;
      vy += (dy - vy) * 0.25;
      cx += dx * 0.16;
      cy += dy * 0.16;
      angle += hovering ? 1.8 : 0.65;

      // Subtle velocity-driven 3D tilt
      const tiltY = Math.max(-28, Math.min(28, vx * 0.9));
      const tiltX = Math.max(-28, Math.min(28, -vy * 0.9));
      const ringScale = pressing ? 0.78 : hovering ? 1.38 : 1;
      const shapeScale = pressing ? 0.72 : hovering ? 1.25 : 1;

      glow.style.transform = `translate3d(${cx - 180}px, ${cy - 180}px, 0)`;
      coreDot.style.transform = `translate3d(${tx - 4}px, ${ty - 4}px, 0) scale(${pressing ? 1.6 : hovering ? 0.65 : 1})`;

      outerRing.style.transform = `translate3d(${cx - 26}px, ${cy - 26}px, 0) perspective(420px) rotateX(${tiltX + 26}deg) rotateY(${tiltY}deg) rotateZ(${angle * 0.4}deg) scale(${ringScale})`;

      shape.style.transform = `translate3d(${cx - 14}px, ${cy - 14}px, 0) perspective(420px) rotateX(${-tiltX}deg) rotateY(${-tiltY}deg) rotateZ(${-angle}deg) scale(${shapeScale})`;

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
      shape.style.opacity = "1";
      coreDot.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      hovering = Boolean(
        target?.closest("a, button, [role='button'], [role='menuitem'], input, select"),
      );
      outerRing.style.borderColor = hovering
        ? "rgba(34,211,238,0.88)"
        : "rgba(139,92,246,0.68)";
      outerRing.style.boxShadow = hovering
        ? "0 0 24px rgba(34,211,238,0.45), inset 0 0 12px rgba(139,92,246,0.28)"
        : "0 0 18px rgba(139,92,246,0.34), inset 0 0 10px rgba(34,211,238,0.18)";
      shape.style.borderColor = hovering
        ? "rgba(248,250,252,0.88)"
        : "rgba(34,211,238,0.68)";
    };

    const onDown = () => {
      pressing = true;
      clickPulse.style.transition = "none";
      clickPulse.style.opacity = "0.75";
      clickPulse.style.transform = `translate3d(${tx - 24}px, ${ty - 24}px, 0) scale(0.35)`;
      requestAnimationFrame(() => {
        clickPulse.style.transition =
          "transform 520ms cubic-bezier(0.22,1,0.36,1), opacity 520ms ease-out";
        clickPulse.style.opacity = "0";
        clickPulse.style.transform = `translate3d(${tx - 24}px, ${ty - 24}px, 0) scale(2.1)`;
      });
    };

    const onUp = () => {
      pressing = false;
    };

    const onLeave = () => {
      glow.style.opacity = "0";
      outerRing.style.opacity = "0";
      shape.style.opacity = "0";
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
      {/* Ambient radial trailing light aura */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[1] h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(34,211,238,0.08) 40%, transparent 72%)",
          willChange: "transform",
        }}
      />

      {/* Outer 3D tilting orbital circle ring */}
      <div
        ref={outerRingRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-[52px] w-[52px] rounded-full border-[1.75px] border-[#8b5cf6]/70 opacity-0 transition-[opacity,border-color,box-shadow] duration-200"
        style={{
          willChange: "transform",
          transformStyle: "preserve-3d",
          boxShadow:
            "0 0 18px rgba(139,92,246,0.34), inset 0 0 10px rgba(34,211,238,0.18)",
        }}
      >
        {/* Subtle orbiting highlight bead on the 3D circle */}
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]" />
      </div>

      {/* Inner counter-rotating 3D geometric diamond shape */}
      <div
        ref={shapeRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-[28px] w-[28px] rotate-45 rounded-[5px] border border-[#22d3ee]/70 opacity-0 transition-[opacity,border-color] duration-200"
        style={{
          willChange: "transform",
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(34,211,238,0.06))",
        }}
      />

      {/* Crisp metallic core tracking dot */}
      <div
        ref={coreDotRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[91] h-2 w-2 rounded-full bg-[#f8fafc] opacity-0 shadow-[0_0_10px_#22d3ee,0_0_18px_#8b5cf6] transition-opacity duration-200"
        style={{ willChange: "transform" }}
      />

      {/* Expanding 3D circle click pulse */}
      <div
        ref={clickPulseRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[89] h-12 w-12 rounded-full border border-[#22d3ee]/75 opacity-0 shadow-[0_0_16px_rgba(34,211,238,0.45)]"
        style={{ willChange: "transform, opacity" }}
      />
    </>
  );
}
