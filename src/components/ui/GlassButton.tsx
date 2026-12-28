"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { usePreferences } from "@/components/layout/PreferencesProvider";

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
 * Fixed-size liquid-fill button: zero expanding, scaling, or magnetic shifting
 * on hover, focus, or tap — keeps identical dimensions and alignment in every state.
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
  const { motionEnabled } = usePreferences();
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null);
  const rippleId = useRef(1);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!motionEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const id = rippleId.current++;
    setRipple({ id, x: event.clientX - rect.left, y: event.clientY - rect.top });
    setTimeout(() => {
      setRipple((curr) => (curr?.id === id ? null : curr));
    }, 560);
  };

  const baseStyles =
    "btn-liquid group relative inline-flex h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-[border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cyan)]";

  const variantStyles =
    variant === "primary"
      ? "border border-[#32e5ff]/45 bg-[image:var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-lg shadow-[#8655ff]/30 hover:shadow-[#32e5ff]/40"
      : variant === "secondary"
        ? "btn-dual-border text-[var(--text)] backdrop-blur-md hover:text-white"
        : "border border-[#c8d5ee]/20 bg-[#0c1224]/50 text-[var(--secondary)] hover:border-[#32e5ff]/55 hover:text-white";

  const inner = (
    <>
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="glass-ripple pointer-events-none absolute h-20 w-20 rounded-full bg-white/25"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  const sharedProps = {
    className: `${baseStyles} ${variantStyles} ${className}`,
    "aria-label": ariaLabel,
    onPointerDown: handlePointerDown,
  };

  if (href) {
    if (download) return <a href={href} download {...sharedProps}>{inner}</a>;
    if (external) return <a href={href} target="_blank" rel="noopener noreferrer" {...sharedProps}>{inner}</a>;
    return <Link href={href} {...sharedProps}>{inner}</Link>;
  }

  return <button type="button" onClick={onClick} {...sharedProps}>{inner}</button>;
}
