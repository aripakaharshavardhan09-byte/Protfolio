"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

/**
 * Minimal universe-inspired starfield background matching Reference 01 & 02:
 * Deep obsidian-navy canvas with subtle blue/violet glows and slow depth-layered star particles.
 * Zero rotating wireframe boxes or dense distracting grids.
 */
export function CinematicScene() {
  const { motionEnabled, mode, theme } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLight = theme === "light";
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const starCount = isMobile ? 110 : mode === "lite" ? 90 : 280;

    let seed = 202612;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const stars = Array.from({ length: starCount }, () => ({
      x: rand() * width,
      y: rand() * height,
      r: 0.45 + rand() * 1.45,
      speed: 0.04 + rand() * 0.14,
      depth: 0.2 + rand() * 0.8,
      twinkle: rand() * Math.PI * 2,
      color: rand() > 0.72 ? "#38dfff" : rand() > 0.5 ? "#a855f7" : "#f8fafc",
    }));

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;
    let paused = false;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(width, 1) - 0.5) * 26;
      ty = (e.clientY / Math.max(height, 1) - 0.5) * 18;
    };

    const onVis = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const draw = (time: number) => {
      if (!paused) {
        mx += (tx - mx) * 0.04;
        my += (ty - my) * 0.04;

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          if (motionEnabled) {
            s.y -= s.speed;
            if (s.y < -6) {
              s.y = height + 6;
              s.x = rand() * width;
            }
          }
          const px = s.x + mx * s.depth;
          const py = s.y + my * s.depth;
          const alpha =
            (isLight ? 0.14 : 0.28 + s.depth * 0.52) *
            (0.75 + Math.sin(time * 0.0014 + s.twinkle) * 0.25);

          ctx.globalAlpha = alpha;
          ctx.fillStyle = isLight ? "#475569" : s.color;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (motionEnabled) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [motionEnabled, mode, theme]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle universe-inspired electric blue & royal violet atmospheric gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === "light"
              ? "radial-gradient(ellipse 65% 55% at 78% 28%, rgba(22,139,255,0.08), transparent 65%), radial-gradient(ellipse 55% 50% at 15% 75%, rgba(147,51,234,0.07), transparent 65%)"
              : "radial-gradient(ellipse 58% 52% at 74% 42%, rgba(22,139,255,0.16), transparent 65%), radial-gradient(ellipse 52% 48% at 92% 38%, rgba(147,51,234,0.18), transparent 62%), radial-gradient(ellipse 46% 42% at 10% 85%, rgba(16,26,48,0.6), transparent 72%)",
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
