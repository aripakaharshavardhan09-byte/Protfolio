"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const glowRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = glowRef.current;
    const reticle = reticleRef.current;
    if (!glow || !reticle) return;

    let targetX = -200;
    let targetY = -200;
    let curX = -200;
    let curY = -200;
    let hovering = false;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      glow.style.transform = `translate3d(${curX - 180}px, ${curY - 180}px, 0)`;
      reticle.style.transform = `translate3d(${curX - 16}px, ${curY - 16}px, 0) rotate(${hovering ? 45 : 0}deg) scale(${hovering ? 1.45 : 1})`;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = "1";
      reticle.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      hovering = Boolean(target?.closest("a, button, [role='button'], input, select"));
      reticle.style.borderColor = hovering
        ? "rgba(34,211,238,0.85)"
        : "rgba(139,92,246,0.58)";
    };

    const onLeave = () => {
      glow.style.opacity = "0";
      reticle.style.opacity = "0";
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
        className="no-print pointer-events-none fixed left-0 top-0 z-[1] h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(34,211,238,0.08) 40%, transparent 72%)",
          willChange: "transform",
        }}
      />
      <div
        ref={reticleRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-md border border-[#8b5cf6]/60 opacity-0 shadow-[0_0_16px_rgba(139,92,246,0.28)] transition-[opacity,border-color] duration-200"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
