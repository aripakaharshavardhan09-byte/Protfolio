"use client";

import { useId } from "react";
import { motion } from "motion/react";

export const AHV_VIEWBOX = "0 0 116 48";

/**
 * Single source of truth for the corrected AHV signature monogram geometry:
 * - A: angular minimal letter with internal crossbar only (zero horizontal bridge toward H)
 * - H: clean vertical spines with internal violet-to-cyan energy crossbar
 * - V: continuous geometric stroke linked seamlessly from H top-right
 */
export const AHV_PATHS = {
  aOuter: "M8 40 L22 8 L36 40",
  aBar: "M14.2 27.5 L29.8 27.5",
  hLeft: "M44 8 L44 40",
  hBar: "M44 25 L68 25",
  hRight: "M68 8 L68 40",
  vStroke: "M68 8 L88 40 L108 8",
} as const;

interface AhvLogoMarkProps {
  variant?: "3d" | "flat";
  tone?: "dark" | "light";
  animated?: boolean;
  className?: string;
  label?: string;
  /** Optional custom initials when the template is reused for another person */
  initials?: string;
}

export function AhvLogoMark({
  variant = "flat",
  tone = "dark",
  animated = false,
  className = "h-8 w-auto",
  label = "AHV",
  initials = "AHV",
}: AhvLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const isDark = tone === "dark";
  const chromeId = `ahv-chrome-${uid}`;
  const bevelId = `ahv-bevel-${uid}`;
  const energyId = `ahv-energy-${uid}`;

  // Reusable fallback for non-AHV portfolio owners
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

  const strokeW = variant === "3d" ? 5.6 : 5.2;
  const barW = variant === "3d" ? 4.6 : 4.2;

  const renderStatic = () => (
    <>
      {variant === "3d" && (
        <g opacity={isDark ? 0.55 : 0.25} transform="translate(0 1.4)">
          <path d={AHV_PATHS.aOuter} stroke="#050508" strokeWidth={strokeW + 1.2} strokeLinejoin="bevel" strokeLinecap="butt" />
          <path d={AHV_PATHS.aBar} stroke="#050508" strokeWidth={barW + 1} strokeLinecap="butt" />
          <path d={AHV_PATHS.hLeft} stroke="#050508" strokeWidth={strokeW + 1.2} strokeLinecap="butt" />
          <path d={AHV_PATHS.hBar} stroke="#050508" strokeWidth={barW + 1} strokeLinecap="butt" />
          <path d={AHV_PATHS.hRight} stroke="#050508" strokeWidth={strokeW + 1.2} strokeLinecap="butt" />
          <path d={AHV_PATHS.vStroke} stroke="#050508" strokeWidth={strokeW + 1.2} strokeLinejoin="bevel" strokeLinecap="butt" />
        </g>
      )}
      <path
        d={AHV_PATHS.aOuter}
        stroke={`url(#${chromeId})`}
        strokeWidth={strokeW}
        strokeLinecap="butt"
        strokeLinejoin="bevel"
      />
      <path
        d={AHV_PATHS.aBar}
        stroke={`url(#${energyId})`}
        strokeWidth={barW}
        strokeLinecap="butt"
      />
      <path
        d={AHV_PATHS.hLeft}
        stroke={`url(#${chromeId})`}
        strokeWidth={strokeW}
        strokeLinecap="butt"
      />
      <path
        d={AHV_PATHS.hBar}
        stroke={`url(#${energyId})`}
        strokeWidth={barW}
        strokeLinecap="butt"
      />
      <path
        d={AHV_PATHS.hRight}
        stroke={`url(#${chromeId})`}
        strokeWidth={strokeW}
        strokeLinecap="butt"
      />
      <path
        d={AHV_PATHS.vStroke}
        stroke={`url(#${chromeId})`}
        strokeWidth={strokeW}
        strokeLinecap="butt"
        strokeLinejoin="bevel"
      />
      {variant === "3d" && isDark && (
        <g opacity="0.5">
          <path d={AHV_PATHS.aOuter} stroke={`url(#${bevelId})`} strokeWidth="1.2" strokeLinejoin="bevel" />
          <path d={AHV_PATHS.hLeft} stroke={`url(#${bevelId})`} strokeWidth="1.2" />
          <path d={AHV_PATHS.hRight} stroke={`url(#${bevelId})`} strokeWidth="1.2" />
          <path d={AHV_PATHS.vStroke} stroke={`url(#${bevelId})`} strokeWidth="1.2" strokeLinejoin="bevel" />
        </g>
      )}
    </>
  );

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
        <linearGradient
          id={chromeId}
          gradientUnits="userSpaceOnUse"
          x1="8"
          y1="8"
          x2="108"
          y2="40"
        >
          <stop offset="0%" stopColor={isDark ? "#F8FAFC" : "#0B0F19"} />
          <stop offset="38%" stopColor={isDark ? "#CBD5E1" : "#334155"} />
          <stop offset="72%" stopColor={isDark ? "#F8FAFC" : "#0B0F19"} />
          <stop offset="100%" stopColor={isDark ? "#8B5CF6" : "#334155"} />
        </linearGradient>
        <linearGradient
          id={bevelId}
          gradientUnits="userSpaceOnUse"
          x1="8"
          y1="8"
          x2="108"
          y2="40"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#C0C0C0" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient
          id={energyId}
          gradientUnits="userSpaceOnUse"
          x1="14"
          y1="26"
          x2="68"
          y2="26"
        >
          <stop offset="0%" stopColor={isDark ? "#8B5CF6" : "#0B0F19"} />
          <stop offset="50%" stopColor={isDark ? "#C0C0C0" : "#475569"} />
          <stop offset="100%" stopColor={isDark ? "#22D3EE" : "#0B0F19"} />
        </linearGradient>
      </defs>

      {animated ? (
        <>
          <motion.path
            d={AHV_PATHS.aOuter}
            stroke={`url(#${chromeId})`}
            strokeWidth={strokeW}
            strokeLinecap="butt"
            strokeLinejoin="bevel"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={AHV_PATHS.aBar}
            stroke={`url(#${energyId})`}
            strokeWidth={barW}
            strokeLinecap="butt"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={AHV_PATHS.hLeft}
            stroke={`url(#${chromeId})`}
            strokeWidth={strokeW}
            strokeLinecap="butt"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.96, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={AHV_PATHS.hBar}
            stroke={`url(#${energyId})`}
            strokeWidth={barW}
            strokeLinecap="butt"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.18, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={AHV_PATHS.hRight}
            stroke={`url(#${chromeId})`}
            strokeWidth={strokeW}
            strokeLinecap="butt"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.26, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={AHV_PATHS.vStroke}
            stroke={`url(#${chromeId})`}
            strokeWidth={strokeW}
            strokeLinecap="butt"
            strokeLinejoin="bevel"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.36, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          />
          {variant === "3d" && isDark && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.58 }}
              transition={{ delay: 1.72, duration: 0.45 }}
            >
              <path d={AHV_PATHS.aOuter} stroke={`url(#${bevelId})`} strokeWidth="1.25" strokeLinejoin="bevel" />
              <path d={AHV_PATHS.hLeft} stroke={`url(#${bevelId})`} strokeWidth="1.25" />
              <path d={AHV_PATHS.hRight} stroke={`url(#${bevelId})`} strokeWidth="1.25" />
              <path d={AHV_PATHS.vStroke} stroke={`url(#${bevelId})`} strokeWidth="1.25" strokeLinejoin="bevel" />
            </motion.g>
          )}
        </>
      ) : (
        renderStatic()
      )}
    </svg>
  );
}
