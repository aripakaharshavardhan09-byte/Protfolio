"use client";

import Image from "next/image";
import { useState } from "react";
import { portfolio } from "@/lib/portfolio";

interface PortraitAvatarProps {
  className?: string;
  sizes?: string;
  priority?: boolean;
  overrideSrc?: string | null;
  overridePosition?: string;
}

export function PortraitAvatar({
  className = "",
  sizes = "(max-width: 768px) 240px, 320px",
  priority = false,
  overrideSrc,
  overridePosition,
}: PortraitAvatarProps) {
  const [failed, setFailed] = useState(false);
  const src = overrideSrc !== undefined ? overrideSrc : portfolio.profile.photo.src;
  const objectPosition = overridePosition ?? portfolio.profile.photo.objectPosition;
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-strong)] ${className}`}
    >
      {showImage ? (
        <Image
          src={src as string}
          alt={portfolio.profile.photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover"
          style={{ objectPosition }}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#172033] via-[#0f172a] to-[#08090d] text-[var(--text)]"
          role="img"
          aria-label={portfolio.profile.photo.alt}
        >
          <span className="font-display text-4xl font-semibold tracking-[0.14em] text-[var(--accent-cyan)]">
            {portfolio.profile.photo.fallbackInitials}
          </span>
        </div>
      )}
    </div>
  );
}
