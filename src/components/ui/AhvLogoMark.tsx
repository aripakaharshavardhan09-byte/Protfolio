"use client";

import { useId } from "react";

/**
 * Single source of truth matching the uploaded diamond-cut AHV logo:
 * - A: pure angular inverted-V chevron (NO horizontal crossbar, apex taller than H)
 * - H: twin vertical pillars with diamond-chiseled caps + internal crossbar ONLY
 * - V: flows directly from H's top-right shoulder, plunging below baseline in a sharp tip
 */
export const AHV_VIEWBOX = "0 0 144 56";

export const AHV_SHAPES = {
  // A (NO crossbar) — left and right sloped facets meet at sharp apex (32, 4)
  aPoly: "8,45 16.5,45 32,16.5 47.5,45 56,45 32,4",
  aLeftLit: "8,45 32,4 32,10.5 12.2,45",
  aLeftShade: "12.2,45 32,10.5 32,16.5 16.5,45",
  aRightLit: "32,4 56,45 51.8,45 32,10.5",
  aRightShade: "32,10.5 51.8,45 47.5,45 32,16.5",

  // H left vertical pillar (57..65.5, y 11..45)
  hLeftPoly: "57,11 65.5,11 65.5,45 57,45",
  hLeftLit: "57,11 61.25,15.2 61.25,40.8 57,45",
  hLeftShade: "61.25,15.2 65.5,11 65.5,45 61.25,40.8",

  // H internal horizontal crossbar ONLY (no connection to A!)
  hBarPoly: "65.5,24.2 85.5,24.2 85.5,31.4 65.5,31.4",
  hBarLit: "65.5,24.2 85.5,24.2 85.5,27.8 65.5,27.8",
  hBarShade: "65.5,27.8 85.5,27.8 85.5,31.4 65.5,31.4",

  // H right vertical pillar (85.5..94, y 11..45)
  hRightPoly: "85.5,11 94,11 94,45 85.5,45",
  hRightLit: "85.5,11 89.75,15.2 89.75,40.8 85.5,45",
  hRightShade: "89.75,15.2 94,11 94,45 89.75,40.8",

  // V flowing directly from H right shoulder (94, 11) down below baseline to (112, 52)
  vPoly: "94,11 102.5,11 112,39.5 128.5,11 137,11 112,52",
  vLeftLit: "94,11 112,52 112,45.5 98.3,11",
  vLeftShade: "98.3,11 112,45.5 112,39.5 102.5,11",
  vRightLit: "112,52 137,11 132.7,11 112,45.5",
  vRightShade: "112,45.5 132.7,11 128.5,11 112,39.5",
} as const;

interface AhvLogoMarkProps {
  variant?: "3d" | "flat";
  tone?: "dark" | "light";
  className?: string;
  label?: string;
  initials?: string;
}

export function AhvLogoMark({
  variant = "3d",
  tone = "dark",
  className = "h-8 w-auto",
  label = "AHV",
  initials = "AHV",
}: AhvLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const isDark = tone === "dark";
  const silverId = `ahv-silver-${uid}`;
  const violetId = `ahv-violet-${uid}`;
  const vGradId = `ahv-v-${uid}`;
  const ridgeId = `ahv-ridge-${uid}`;

  if (initials.toUpperCase() !== "AHV") {
    return (
      <span
        aria-label={initials}
        className={`inline-flex items-center font-name font-extrabold uppercase tracking-[0.16em] ${
          isDark ? "gradient-accent-text" : "text-[#0b0f19]"
        } ${className}`}
      >
        {initials}
      </span>
    );
  }

  return (
    <svg
      viewBox={AHV_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={silverId} gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="56" y2="45">
          <stop offset="0%" stopColor={isDark ? "#FFFFFF" : "#0B0F19"} />
          <stop offset="48%" stopColor={isDark ? "#CBD5E1" : "#334155"} />
          <stop offset="100%" stopColor={isDark ? "#94A3B8" : "#0F172A"} />
        </linearGradient>
        <linearGradient id={violetId} gradientUnits="userSpaceOnUse" x1="57" y1="11" x2="94" y2="45">
          <stop offset="0%" stopColor={isDark ? "#F8FAFC" : "#0B0F19"} />
          <stop offset="52%" stopColor={isDark ? "#CBD5E1" : "#334155"} />
          <stop offset="100%" stopColor={isDark ? "#A78BFA" : "#475569"} />
        </linearGradient>
        <linearGradient id={vGradId} gradientUnits="userSpaceOnUse" x1="94" y1="11" x2="137" y2="52">
          <stop offset="0%" stopColor={isDark ? "#E2E8F0" : "#0B0F19"} />
          <stop offset="46%" stopColor={isDark ? "#A78BFA" : "#334155"} />
          <stop offset="100%" stopColor={isDark ? "#8B5CF6" : "#0B0F19"} />
        </linearGradient>
        <linearGradient id={ridgeId} gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="137" y2="52">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? "0.9" : "0.25"} />
          <stop offset="55%" stopColor="#22D3EE" stopOpacity={isDark ? "0.45" : "0.1"} />
          <stop offset="100%" stopColor="#C4B5FD" stopOpacity={isDark ? "0.8" : "0.2"} />
        </linearGradient>
      </defs>

      {/* Base diamond-cut letter silhouettes */}
      <polygon points={AHV_SHAPES.aPoly} fill={`url(#${silverId})`} />
      <polygon points={AHV_SHAPES.hLeftPoly} fill={`url(#${violetId})`} />
      <polygon points={AHV_SHAPES.hBarPoly} fill={`url(#${violetId})`} />
      <polygon points={AHV_SHAPES.hRightPoly} fill={`url(#${violetId})`} />
      <polygon points={AHV_SHAPES.vPoly} fill={`url(#${vGradId})`} />

      {/* Diamond-cut chiseled bevel facets */}
      {variant === "3d" && (
        <>
          <polygon points={AHV_SHAPES.aLeftLit} fill="#FFFFFF" opacity={isDark ? 0.38 : 0.12} />
          <polygon points={AHV_SHAPES.aLeftShade} fill="#050508" opacity={isDark ? 0.34 : 0.22} />
          <polygon points={AHV_SHAPES.aRightLit} fill="#E2E8F0" opacity={isDark ? 0.28 : 0.1} />
          <polygon points={AHV_SHAPES.aRightShade} fill="#050508" opacity={isDark ? 0.42 : 0.28} />

          <polygon points={AHV_SHAPES.hLeftLit} fill="#FFFFFF" opacity={isDark ? 0.34 : 0.14} />
          <polygon points={AHV_SHAPES.hLeftShade} fill="#1E1B4B" opacity={isDark ? 0.38 : 0.25} />
          <polygon points={AHV_SHAPES.hBarLit} fill="#FFFFFF" opacity={isDark ? 0.42 : 0.18} />
          <polygon points={AHV_SHAPES.hBarShade} fill="#1E1B4B" opacity={isDark ? 0.44 : 0.28} />
          <polygon points={AHV_SHAPES.hRightLit} fill="#FFFFFF" opacity={isDark ? 0.3 : 0.12} />
          <polygon points={AHV_SHAPES.hRightShade} fill="#312E81" opacity={isDark ? 0.4 : 0.26} />

          <polygon points={AHV_SHAPES.vLeftLit} fill="#FFFFFF" opacity={isDark ? 0.32 : 0.12} />
          <polygon points={AHV_SHAPES.vLeftShade} fill="#1E1B4B" opacity={isDark ? 0.4 : 0.28} />
          <polygon points={AHV_SHAPES.vRightLit} fill="#C4B5FD" opacity={isDark ? 0.38 : 0.12} />
          <polygon points={AHV_SHAPES.vRightShade} fill="#1E1B4B" opacity={isDark ? 0.36 : 0.26} />

          {/* Crisp specular ridge highlights */}
          <path
            d="M12.2 45 L32 10.5 L51.8 45 M61.25 15.2 L61.25 40.8 M65.5 27.8 L85.5 27.8 M89.75 15.2 L89.75 40.8 M98.3 11 L112 45.5 L132.7 11"
            stroke={`url(#${ridgeId})`}
            strokeWidth="0.95"
            strokeLinejoin="miter"
          />
        </>
      )}
    </svg>
  );
}
