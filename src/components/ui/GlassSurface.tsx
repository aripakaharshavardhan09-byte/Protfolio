"use client";

import type { ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  strong?: boolean;
  radiusClassName?: string;
}

/**
 * Lightweight GPU-friendly glowing glass surface.
 * Removed per-mousemove React state tilt/scale/ripples so clicking inner buttons/links
 * never shifts the card underneath the pointer and scrolling stays 60 FPS smooth.
 */
export function GlassSurface({
  children,
  className = "",
  interactive = false,
  radiusClassName = "rounded-[24px]",
}: GlassSurfaceProps) {
  return (
    <div
      className={`glass-panel relative overflow-hidden ${radiusClassName} ${
        interactive ? "transition-[box-shadow,border-color] duration-250" : ""
      } ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
