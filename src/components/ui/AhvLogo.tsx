"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type MouseEvent, type TouchEvent } from "react";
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
  const pathname = usePathname();
  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";
  const lastTapRef = useRef<number>(0);

  const openLogoInterface = () => {
    window.dispatchEvent(new Event(OPEN_INTRO_EVENT));
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (pathname === "/") {
      e.preventDefault();
      window.history.replaceState(null, "", "/#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleDoubleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    openLogoInterface();
  };

  // Reliable mobile double-tap detection
  const handleTouchEnd = (e: TouchEvent<HTMLAnchorElement>) => {
    const now = Date.now();
    if (now - lastTapRef.current < 320 && now - lastTapRef.current > 40) {
      e.preventDefault();
      openLogoInterface();
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  return (
    <Link
      href="/#home"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onTouchEnd={handleTouchEnd}
      title="Click for Home · Double-tap for AHV Aurora Intro"
      aria-label={`${initials} — Return to home (double-click to open logo interface)`}
      className="group relative inline-flex items-center justify-center overflow-hidden px-1 py-1 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
    >
      <AhvLogoMark
        variant={variant}
        tone="dark"
        initials={initials}
        label={initials}
        className={`${className} transition-[filter,transform] duration-300 group-hover:scale-[1.06] group-hover:drop-shadow-[0_0_18px_rgba(50,229,255,0.65)]`}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </Link>
  );
}
