"use client";

import Link from "next/link";
import { useId } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { OPEN_INTRO_EVENT } from "@/components/ui/IntroSplash";

interface AhvLogoProps {
  className?: string;
  onClick?: () => void;
}

export function AhvLogo({ className = "h-8 w-auto", onClick }: AhvLogoProps) {
  const { theme } = usePreferences();
  const uid = useId().replace(/:/g, "");
  const chromeId = `ahv-chrome-${uid}`;
  const energyId = `ahv-energy-${uid}`;
  const isDark = theme === "dark";

  const handleDoubleClick = () => {
    window.dispatchEvent(new Event(OPEN_INTRO_EVENT));
  };

  return (
    <Link
      href="/#home"
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      title="Click for Home · Double-click for AHV Intro"
      aria-label="AHV — Home (double-click to open logo intro)"
      className="group relative inline-flex items-center justify-center overflow-hidden px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--violet)]"
    >
      <svg
        viewBox="0 0 116 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} transition-[filter,transform] duration-300 group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_16px_rgba(139,92,246,0.65)]`}
        role="img"
        aria-hidden="true"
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
            <stop offset="40%" stopColor={isDark ? "#C0C0C0" : "#334155"} />
            <stop offset="72%" stopColor={isDark ? "#F8FAFC" : "#0B0F19"} />
            <stop offset="100%" stopColor={isDark ? "#8B5CF6" : "#334155"} />
          </linearGradient>
          <linearGradient
            id={energyId}
            gradientUnits="userSpaceOnUse"
            x1="14"
            y1="25"
            x2="70"
            y2="25"
          >
            <stop offset="0%" stopColor={isDark ? "#8B5CF6" : "#0B0F19"} />
            <stop offset="50%" stopColor={isDark ? "#C0C0C0" : "#475569"} />
            <stop offset="100%" stopColor={isDark ? "#22D3EE" : "#0B0F19"} />
          </linearGradient>
        </defs>

        {/* A (precision beveled apex) */}
        <path
          d="M8 40 L22 8 L36 40"
          stroke={`url(#${chromeId})`}
          strokeWidth="5.4"
          strokeLinecap="butt"
          strokeLinejoin="bevel"
        />
        {/* Left spine of H */}
        <path
          d="M44 8 L44 40"
          stroke={`url(#${chromeId})`}
          strokeWidth="5.4"
          strokeLinecap="butt"
        />
        {/* Continuous energy crossbar bridging A & H */}
        <path
          d="M14.5 26 L68 26"
          stroke={`url(#${energyId})`}
          strokeWidth="4.6"
          strokeLinecap="butt"
        />
        {/* Shared right spine of H */}
        <path
          d="M68 8 L68 40"
          stroke={`url(#${chromeId})`}
          strokeWidth="5.4"
          strokeLinecap="butt"
        />
        {/* Interconnected V linked seamlessly from H top-right */}
        <path
          d="M68 8 L88 40 L108 8"
          stroke={`url(#${chromeId})`}
          strokeWidth="5.4"
          strokeLinecap="butt"
          strokeLinejoin="bevel"
        />
      </svg>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </Link>
  );
}
