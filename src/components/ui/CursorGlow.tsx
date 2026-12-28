"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const glowRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const clickPulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    const head = headRef.current;
    const eyes = eyesRef.current;
    const clickPulse = clickPulseRef.current;
    if (!glow || !head || !eyes || !clickPulse) return;

    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let vx = 0;
    let vy = 0;
    let hovering = false;
    let pressing = false;
    let initialized = false;
    let blinkTimer = 0;
    let rafId = 0;

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      vx += (dx - vx) * 0.25;
      vy += (dy - vy) * 0.25;
      cx += dx * 0.2;
      cy += dy * 0.2;

      const tiltZ = Math.max(-18, Math.min(18, vx * 0.6));
      const tiltX = Math.max(-18, Math.min(18, -vy * 0.45));
      const scale = pressing ? 0.86 : hovering ? 1.16 : 1;

      const eyeDX = Math.max(-2.4, Math.min(2.4, vx * 0.14));
      const eyeDY = Math.max(-1.6, Math.min(1.6, vy * 0.1));
      blinkTimer += 1;
      const blinking = blinkTimer % 220 > 211;

      glow.style.transform = `translate3d(${cx - 140}px, ${cy - 140}px, 0)`;
      head.style.transform = `translate3d(${cx - 21}px, ${cy - 21}px, 0) perspective(240px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) scale(${scale})`;
      eyes.setAttribute(
        "transform",
        `translate(${eyeDX.toFixed(2)} ${eyeDY.toFixed(2)}) scale(1 ${blinking ? "0.18" : hovering ? "1.18" : "1"})`,
      );
      eyes.style.transformOrigin = "16px 17px";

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
      head.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      hovering = Boolean(
        target?.closest("a, button, [role='button'], [role='menuitem'], input, select"),
      );
      head.style.filter = hovering
        ? "drop-shadow(0 0 12px rgba(34,211,238,0.65))"
        : "drop-shadow(0 0 8px rgba(139,92,246,0.45))";
    };

    const onDown = () => {
      pressing = true;
      clickPulse.style.transition = "none";
      clickPulse.style.opacity = "0.75";
      clickPulse.style.transform = `translate3d(${tx - 18}px, ${ty - 18}px, 0) scale(0.45)`;
      requestAnimationFrame(() => {
        clickPulse.style.transition =
          "transform 460ms cubic-bezier(0.22,1,0.36,1), opacity 460ms ease-out";
        clickPulse.style.opacity = "0";
        clickPulse.style.transform = `translate3d(${tx - 18}px, ${ty - 18}px, 0) scale(2.0)`;
      });
    };

    const onUp = () => {
      pressing = false;
    };

    const onLeave = () => {
      glow.style.opacity = "0";
      head.style.opacity = "0";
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
      {/* Soft trailing ambient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[1] h-[260px] w-[260px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.13) 0%, rgba(34,211,238,0.06) 44%, transparent 72%)",
          willChange: "transform",
        }}
      />

      {/* Enlarged 42x42 moving 3D robot head cursor (styled in AHV Obsidian Chrome palette) */}
      <div
        ref={headRef}
        aria-hidden="true"
        data-testid="robot-cursor-head"
        className="no-print pointer-events-none fixed left-0 top-0 z-[91] h-[42px] w-[42px] opacity-0 transition-[opacity,filter] duration-200"
        style={{ willChange: "transform" }}
      >
        <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
          {/* Antenna */}
          <line x1="21" y1="8.5" x2="23.2" y2="3.2" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="23.5" cy="3" r="1.9" fill="#8b5cf6" />
          {/* Side ear pods */}
          <circle cx="5" cy="17.5" r="2.6" fill="#101018" stroke="#22d3ee" strokeWidth="0.9" />
          <circle cx="27" cy="17.5" r="2.6" fill="#101018" stroke="#22d3ee" strokeWidth="0.9" />
          {/* Glossy pearl-silver head shell */}
          <rect x="6" y="8" width="20" height="18" rx="9" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.9" />
          {/* Obsidian curved visor */}
          <rect x="9" y="12" width="14" height="10" rx="4.8" fill="#050508" />
          {/* Animated expressive cyan digital eyes */}
          <g ref={eyesRef}>
            <rect x="12" y="14.6" width="2.5" height="4.8" rx="1.25" fill="#22d3ee" />
            <rect x="17.5" y="14.6" width="2.5" height="4.8" rx="1.25" fill="#22d3ee" />
          </g>
        </svg>
      </div>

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
