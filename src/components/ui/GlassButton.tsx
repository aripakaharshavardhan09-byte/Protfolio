"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface GlassButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  download?: boolean;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ariaLabel?: string;
}

/**
 * Rock-solid fixed-size liquid-fill button:
 * - Zero expanding, scaling, ripple re-renders, or pointerdown state jumps
 * - Native <a> / <Link> clicks fire immediately with zero interference
 * - Consistent pill border-radius in idle, hover, active, and focus-visible states
 */
export function GlassButton({
  children,
  href,
  external = false,
  download = false,
  onClick,
  variant = "primary",
  className = "",
  ariaLabel,
}: GlassButtonProps) {
  const baseStyles =
    "btn-liquid group relative inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-4 text-xs font-semibold whitespace-nowrap select-none transition-[border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cyan)] sm:text-sm";

  const variantStyles =
    variant === "primary"
      ? "border border-[#32e5ff]/45 bg-[image:var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-lg shadow-[#8655ff]/25 hover:shadow-[#32e5ff]/35"
      : variant === "secondary"
        ? "btn-dual-border text-[var(--text)] hover:text-white"
        : "border border-[#c8d5ee]/24 bg-[#0c1224]/70 text-[var(--secondary)] hover:border-[#32e5ff]/55 hover:text-white";

  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  const sharedProps = {
    className: `${baseStyles} ${variantStyles} ${className}`,
    "aria-label": ariaLabel,
  };

  if (href) {
    if (download) {
      return (
        <a href={href} download {...sharedProps}>
          {inner}
        </a>
      );
    }
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...sharedProps}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} {...sharedProps}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} {...sharedProps}>
      {inner}
    </button>
  );
}
