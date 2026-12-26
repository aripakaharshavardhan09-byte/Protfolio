"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX - 180}px, ${e.clientY - 180}px, 0)`;
      el.style.opacity = "1";
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="no-print pointer-events-none fixed left-0 top-0 -z-[5] h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(34,211,238,0.06) 40%, transparent 72%)",
        willChange: "transform",
      }}
    />
  );
}
