"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { AhvLogoMark } from "@/components/ui/AhvLogoMark";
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

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (pathname === "/") {
      e.preventDefault();
      window.history.replaceState(null, "", "/#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href="/#home"
      onClick={handleClick}
      aria-label={`${initials} — Return to home`}
      className="group relative inline-flex items-center justify-center overflow-hidden px-1 py-1 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
    >
      <AhvLogoMark
        variant={variant}
        tone="dark"
        initials={initials}
        label={initials}
        className={`${className} transition-[filter,transform] duration-300 group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_16px_rgba(134,85,255,0.65)]`}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </Link>
  );
}
