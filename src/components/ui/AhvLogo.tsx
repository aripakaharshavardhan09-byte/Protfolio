"use client";

import Link from "next/link";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { AhvLogoMark } from "@/components/ui/AhvLogoMark";
import { OPEN_INTRO_EVENT } from "@/components/ui/IntroSplash";
import { portfolio } from "@/lib/portfolio";

interface AhvLogoProps {
  className?: string;
  onClick?: () => void;
  variant?: "3d" | "flat";
}

export function AhvLogo({
  className = "h-8 w-auto",
  onClick,
  variant = "flat",
}: AhvLogoProps) {
  const { theme } = usePreferences();
  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";

  const handleDoubleClick = () => {
    window.dispatchEvent(new Event(OPEN_INTRO_EVENT));
  };

  return (
    <Link
      href="/#home"
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      title={`Click for Home · Double-click for ${initials} Intro`}
      aria-label={`${initials} — Home (double-click to open logo intro)`}
      className="group relative inline-flex items-center justify-center overflow-hidden px-1 py-1 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
    >
      <AhvLogoMark
        variant={variant}
        tone={theme === "dark" ? "dark" : "light"}
        initials={initials}
        label={initials}
        className={`${className} transition-[filter,transform] duration-300 group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_16px_rgba(139,92,246,0.65)]`}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </Link>
  );
}
