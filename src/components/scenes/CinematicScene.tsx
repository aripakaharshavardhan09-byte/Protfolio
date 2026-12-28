"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface Star {
  x: number;
  y: number;
  r: number;
  layer: 0 | 1 | 2;
  depth: number;
  speed: number;
  twinklePhase: number;
  twinkleFreq: number;
  groupPhase: number;
  baseAlpha: number;
  color: string;
}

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
    yRatio: 0.28,
    amp: 46,
    freq: 0.0022,
    speed: 0.00055,
    phase: 0,
    thickness: 150,
    opacity: 0.085,
    colors: ["#32e5ff", "#168bff", "#ab4dff"],
  },
  {
    yRatio: 0.52,
    amp: 58,
    freq: 0.0018,
    speed: -0.00042,
    phase: 2.2,
    thickness: 190,
    opacity: 0.08,
    colors: ["#ab4dff", "#8655ff", "#32e5ff"],
  },
  {
    yRatio: 0.78,
    amp: 42,
    freq: 0.0025,
    speed: 0.00048,
    phase: 4.1,
    thickness: 145,
    opacity: 0.075,
    colors: ["#168bff", "#32e5ff", "#8655ff"],
  },
];

/**
 * Minimal universe-inspired starfield + subtle Milky Way cosmic dust patches
 * + translucent flowing silk wave ribbons matching the cyan / electric-blue / violet palette.
 */
export function CinematicScene() {
  const { motionEnabled } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const starCount = isMobile ? 120 : 300;

    let seed = 20261206;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const stars: Star[] = Array.from({ length: starCount }, (_, idx) => {
      const roll = rand();
      const layer: 0 | 1 | 2 = roll < 0.56 ? 0 : roll < 0.86 ? 1 : 2;
      const depth = layer === 0 ? 0.16 + rand() * 0.14 : layer === 1 ? 0.42 + rand() * 0.2 : 0.78 + rand() * 0.22;
      const r = layer === 0 ? 0.45 + rand() * 0.55 : layer === 1 ? 0.75 + rand() * 0.75 : 1.15 + rand() * 0.9;
      const speed = layer === 0 ? 0.015 + rand() * 0.025 : layer === 1 ? 0.03 + rand() * 0.055 : 0.05 + rand() * 0.09;
      const twinklePeriodSec = 2 + rand() * 4;
      const colorRoll = rand();
      const color =
        colorRoll > 0.78 ? "#32e5ff" : colorRoll > 0.58 ? "#ab4dff" : colorRoll > 0.42 ? "#8655ff" : "#f4f7ff";

      return {
        x: rand() * width,
        y: rand() * height,
        r,
        layer,
        depth,
        speed,
        twinklePhase: rand() * Math.PI * 2,
        twinkleFreq: (Math.PI * 2) / (twinklePeriodSec * 1000),
        groupPhase: (idx % 5) * 1.15,
        baseAlpha: layer === 0 ? 0.34 : layer === 1 ? 0.54 : 0.78,
        color,
      };
    });

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let scrollY = window.scrollY;
    let rafId = 0;
    let paused = document.hidden;

    const onResize = () => resize();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      ty = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onVis = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const drawSilkWave = (w: SilkWaveConfig, time: number) => {
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(0.22, w.colors[0]);
      grad.addColorStop(0.52, w.colors[1]);
      grad.addColorStop(0.78, w.colors[2]);
      grad.addColorStop(1, "transparent");

      const step = isMobile ? 28 : 22;
      const baseY = height * w.yRatio - ((scrollY * 0.04) % (height * 0.4)) + my * 14;
      const t = motionEnabled ? time * w.speed : 0;

      // Soft translucent silk ribbon fill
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

      // Delicate glowing crest line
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
      if (!paused) {
        mx += (tx - mx) * 0.035;
        my += (ty - my) * 0.035;
        ctx.clearRect(0, 0, width, height);

        // Layered transparent silk waves behind stars
        for (let i = 0; i < SILK_WAVES.length; i++) {
          drawSilkWave(SILK_WAVES[i], time);
        }

        // Three-layer depth twinkling starfield
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          if (motionEnabled) {
            s.y -= s.speed;
            if (s.y < -8) {
              s.y = height + 8;
              s.x = rand() * width;
            }
          }

          const parallaxX = mx * (s.layer === 0 ? 2 : s.layer === 1 ? 7 : 13);
          const parallaxY = my * (s.layer === 0 ? 1.5 : s.layer === 1 ? 5 : 10);
          const scrollOffset = (scrollY * s.depth * 0.08) % (height + 16);

          let px = s.x + parallaxX;
          let py = (s.y + parallaxY - scrollOffset) % (height + 16);
          if (py < -8) py += height + 16;
          if (px < -8) px += width + 16;
          if (px > width + 8) px -= width + 16;

          const twinkleWave =
            0.66 +
            0.24 * Math.sin(time * s.twinkleFreq + s.twinklePhase) +
            0.1 * Math.sin(time * 0.00045 + s.groupPhase);
          const alpha = Math.max(0.08, Math.min(1, s.baseAlpha * (motionEnabled ? twinkleWave : 0.86)));

          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();

          if (s.layer === 2 && alpha > 0.62) {
            ctx.globalAlpha = (alpha - 0.55) * 0.35;
            ctx.beginPath();
            ctx.arc(px, py, s.r * 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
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
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [motionEnabled]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Milky Way-inspired blue & violet cosmic dust bands */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 62% 48% at 76% 38%, rgba(22,139,255,0.18), transparent 64%)",
            "radial-gradient(ellipse 52% 46% at 92% 36%, rgba(171,77,255,0.19), transparent 60%)",
            "radial-gradient(ellipse 46% 36% at 12% 18%, rgba(50,229,255,0.09), transparent 68%)",
            "radial-gradient(ellipse 56% 34% at 48% 68%, rgba(134,85,255,0.11), transparent 70%)",
            "radial-gradient(ellipse 48% 32% at 86% 86%, rgba(22,139,255,0.12), transparent 66%)",
            "radial-gradient(ellipse 58% 44% at 6% 84%, rgba(13,22,48,0.62), transparent 74%)",
          ].join(", "),
        }}
      />
      {/* Diagonal wispy Milky Way band */}
      <div
        className="absolute -inset-x-[20%] top-[18%] h-[36vh] -rotate-[14deg] opacity-[0.14] blur-[90px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(22,139,255,0.45) 26%, rgba(50,229,255,0.3) 44%, rgba(134,85,255,0.45) 68%, rgba(171,77,255,0.35) 82%, transparent 100%)",
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
