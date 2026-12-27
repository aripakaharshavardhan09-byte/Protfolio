"use client";

import Image from "next/image";
import { useState } from "react";
import { portfolio } from "@/lib/portfolio";

interface PortraitProps {
  className?: string;
  sizes?: string;
  priority?: boolean;
  overrideSrc?: string | null;
  overridePosition?: string;
}

export function Portrait({
  className = "",
  sizes = "(max-width: 768px) 320px, 420px",
  priority = false,
  overrideSrc,
  overridePosition,
}: PortraitProps) {
  const [failed, setFailed] = useState(false);
  const versionSuffix = portfolio.profile.photo.updatedAt
    ? `?v=${portfolio.profile.photo.updatedAt}`
    : "";
  const defaultSrc = portfolio.profile.photo.src
    ? `${portfolio.profile.photo.src}${versionSuffix}`
    : null;
  const src = overrideSrc !== undefined ? overrideSrc : defaultSrc;
  const objectPosition = overridePosition ?? portfolio.profile.photo.objectPosition;
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-[var(--surface)] border border-[var(--glass-rim-strong)] ${className}`}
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
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#23203a] via-[#181823] to-[#101019] text-[var(--violet)]"
          role="img"
          aria-label={portfolio.profile.photo.alt}
        >
          <span className="font-display text-4xl font-semibold tracking-[0.14em]">
            {portfolio.profile.photo.fallbackInitials}
          </span>
        </div>
      )}
    </div>
  );
}
