"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rot: number;
  vRot: number;
  color: string;
  sparkle: boolean;
}

const COLORS = ["#32e5ff", "#168bff", "#ab4dff", "#8655ff", "#f4f7ff"];

/**
 * Sleek minimal cursor ring/dot + interactive star particles trail on mouse movement.
 * Preserves native cursor on text inputs, disabled on touch devices and reduced motion.
 */
export function CursorGlow() {
  const { motionEnabled } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!canvas || !ring || !dot) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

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

    const particles: StarParticle[] = [];
    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let lastSpawnX = -999;
    let lastSpawnY = -999;
    let hovering = false;
    let inInput = false;
    let initialized = false;
    let rafId = 0;

    const drawFourPointStar = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.28;
        const angle = (i * Math.PI) / 4;
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const spawnBurst = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= 90) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.28 + Math.random() * 1.15;
        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.32,
          size: Math.random() > 0.4 ? 3.2 + Math.random() * 4.4 : 1.3 + Math.random() * 1.8,
          life: 0,
          maxLife: 28 + Math.random() * 24,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          sparkle: Math.random() > 0.36,
        });
      }
    };

    const tick = () => {
      cx += (tx - cx) * 0.24;
      cy += (ty - cy) * 0.24;
      ring.style.transform = `translate3d(${cx - 14}px, ${cy - 14}px, 0) scale(${hovering ? 1.42 : 1})`;
      dot.style.transform = `translate3d(${tx - 2.5}px, ${ty - 2.5}px, 0)`;

      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.rot += p.vRot;

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * (progress < 0.15 ? progress / 0.15 : 1);
        const s = p.size * (1 - progress * 0.42);

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.sparkle ? 10 : 5;

        if (p.sparkle) {
          drawFourPointStar(p.x, p.y, s, p.rot);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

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

      const dist = Math.hypot(tx - lastSpawnX, ty - lastSpawnY);
      if (!inInput && dist > 14) {
        spawnBurst(tx, ty, hovering ? 3 : 2);
        lastSpawnX = tx;
        lastSpawnY = ty;
      }
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-[88]"
      />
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
