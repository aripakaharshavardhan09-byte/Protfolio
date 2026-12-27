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
  const gradMain = `ahv-silver-${uid}`;
  const gradAccent = `ahv-accent-${uid}`;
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
      className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--violet)]"
    >
      <svg
        viewBox="0 0 116 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} transition-[filter,transform] duration-300 group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_14px_rgba(139,92,246,0.65)]`}
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradMain} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isDark ? "#FFFFFF" : "#0B0F19"} />
            <stop offset="55%" stopColor={isDark ? "#CBD5E1" : "#334155"} />
            <stop offset="100%" stopColor={isDark ? "#8B5CF6" : "#0B0F19"} />
          </linearGradient>
          <linearGradient id={gradAccent} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={isDark ? "#8B5CF6" : "#0B0F19"} />
            <stop offset="55%" stopColor={isDark ? "#3B82F6" : "#475569"} />
            <stop offset="100%" stopColor={isDark ? "#22D3EE" : "#0B0F19"} />
          </linearGradient>
        </defs>

        <path
          d="M6 36 L22 6 L38 36"
          stroke={`url(#${gradMain})`}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M15 24 L68 24"
          stroke={`url(#${gradAccent})`}
          strokeWidth="4"
          strokeLinecap="square"
        />
        <path
          d="M44 6 L44 36 M68 6 L68 36"
          stroke={`url(#${gradMain})`}
          strokeWidth="5"
          strokeLinecap="square"
        />
        <path
          d="M78 6 L94 36 L110 6"
          stroke={`url(#${gradMain})`}
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <polygon points="22,2 25.5,6 22,10 18.5,6" fill={isDark ? "#8B5CF6" : "#0B0F19"} />
        <polygon points="94,32 97.5,36 94,40 90.5,36" fill={isDark ? "#22D3EE" : "#0B0F19"} />
      </svg>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </Link>
  );
}
