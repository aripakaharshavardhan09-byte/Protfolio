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
  const [offset, setOffset] = useState({ x: 0, y: 0, pressed: false });
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null);
  const rippleId = useRef(1);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!motionEnabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset((prev) => ({ ...prev, x: dx, y: dy }));
  };

  const handlePointerLeave = () => setOffset({ x: 0, y: 0, pressed: false });

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!motionEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const id = rippleId.current++;
    setRipple({ id, x: event.clientX - rect.left, y: event.clientY - rect.top });
    setOffset((prev) => ({ ...prev, pressed: true }));
    setTimeout(() => {
      setRipple((curr) => (curr?.id === id ? null : curr));
    }, 560);
  };

  const handlePointerUp = () => setOffset((prev) => ({ ...prev, pressed: false }));

  const baseStyles =
    "btn-liquid group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-[border-color,color,box-shadow,filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cyan)]";

  const variantStyles =
    variant === "primary"
      ? "border border-[#32e5ff]/45 bg-[image:var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-lg shadow-[#8655ff]/30 hover:shadow-[#32e5ff]/40"
      : variant === "secondary"
        ? "btn-dual-border text-[var(--text)] backdrop-blur-md hover:text-white"
        : "border border-[#c8d5ee]/20 bg-[#0c1224]/50 text-[var(--secondary)] hover:border-[#32e5ff]/55 hover:text-white";

  const style = motionEnabled
    ? {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${offset.pressed ? 0.96 : 1})`,
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
      }
    : undefined;

  const inner = (
    <>
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="glass-ripple pointer-events-none absolute h-20 w-20 rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  const sharedProps = {
    className: `${baseStyles} ${variantStyles} ${className}`,
    style,
    "aria-label": ariaLabel,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
  };

  if (href) {
    if (download) return <a href={href} download {...sharedProps}>{inner}</a>;
    if (external) return <a href={href} target="_blank" rel="noopener noreferrer" {...sharedProps}>{inner}</a>;
    return <Link href={href} {...sharedProps}>{inner}</Link>;
  }

  return <button type="button" onClick={onClick} {...sharedProps}>{inner}</button>;
}
