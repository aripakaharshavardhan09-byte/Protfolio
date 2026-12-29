"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface SilkWaveConfig {
  yRatio: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  thickness: number;
  opacity: number;
  colors: [string, string, string];
}

const SILK_WAVES: SilkWaveConfig[] = [
  {
    yRatio: 0.3,
    amp: 44,
    freq: 0.0022,
    speed: 0.00055,
    phase: 0,
    thickness: 145,
    opacity: 0.09,
    colors: ["#32e5ff", "#168bff", "#ab4dff"],
  },
  {
    yRatio: 0.54,
    amp: 54,
    freq: 0.0018,
    speed: -0.00042,
    phase: 2.2,
    thickness: 180,
    opacity: 0.085,
    colors: ["#ab4dff", "#8655ff", "#32e5ff"],
  },
  {
    yRatio: 0.78,
    amp: 40,
    freq: 0.0024,
    speed: 0.00048,
    phase: 4.1,
    thickness: 135,
    opacity: 0.08,
    colors: ["#168bff", "#32e5ff", "#8655ff"],
  },
];

/**
 * Translucent silk waves rendered EXCLUSIVELY inside the Home hero section (#home).
 * Removed from all remaining sections for crisp focus and readability.
 */
export function HeroSilkWaves() {
  const { motionEnabled } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    let paused = document.hidden;
    let visibleInViewport = true;
    const isMobile = width < 768;

    const onVis = () => {
      paused = document.hidden;
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visibleInViewport = entry ? entry.isIntersecting : true;
            },
            { threshold: 0.01 },
          )
        : null;
    observer?.observe(canvas);

    const drawWave = (w: SilkWaveConfig, time: number) => {
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.22, w.colors[0]);
      grad.addColorStop(0.52, w.colors[1]);
      grad.addColorStop(0.78, w.colors[2]);
      grad.addColorStop(1, "transparent");

      const step = isMobile ? 28 : 22;
      const baseY = height * w.yRatio;
      const t = motionEnabled ? time * w.speed : 0;

      ctx.save();
      ctx.globalAlpha = w.opacity;
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const yTop =
          baseY +
          Math.sin(x * w.freq + t + w.phase) * w.amp +
          Math.cos(x * w.freq * 1.9 - t * 0.7) * (w.amp * 0.34);
        if (x === -step) ctx.moveTo(x, yTop);
        else ctx.lineTo(x, yTop);
      }
      for (let x = width + step; x >= -step; x -= step) {
        const waveThickness =
          w.thickness * (0.45 + 0.35 * Math.sin(x * 0.002 + t * 1.2 + w.phase));
        const yBot =
          baseY +
          waveThickness +
          Math.sin(x * w.freq + t + w.phase + 0.8) * (w.amp * 0.75);
        ctx.lineTo(x, yBot);
      }
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = w.opacity * 2.2;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const yTop =
          baseY +
          Math.sin(x * w.freq + t + w.phase) * w.amp +
          Math.cos(x * w.freq * 1.9 - t * 0.7) * (w.amp * 0.34);
        if (x === -step) ctx.moveTo(x, yTop);
        else ctx.lineTo(x, yTop);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = (time: number) => {
      if (!paused && visibleInViewport) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < SILK_WAVES.length; i++) {
          drawWave(SILK_WAVES[i], time);
        }
      }
      if (motionEnabled) {
        rafId = window.requestAnimationFrame(draw);
      }
    };
    draw(0);

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",
      }}
    />
  );
}
