"use client";

import { TechLogo } from "@/components/icons/TechIcons";
import { portfolio } from "@/lib/portfolio";

export function TechMarquee() {
  // STRICT DATA SOURCE: Only verified items explicitly listed in Technical Skills (zero duplicates, zero inferred frameworks)
  const verifiedSkills = Array.from(
    new Map(
      portfolio.skills
        .flatMap((group) => group.items)
        .map((item) => [item.name.toLowerCase(), item.name]),
    ).values(),
  );

  if (verifiedSkills.length === 0) return null;

  const row = [...verifiedSkills, ...verifiedSkills];

  return (
    <div
      aria-label="Verified technical skills marquee"
      className="marquee-mask relative z-10 overflow-hidden border-y border-[var(--glass-rim)] bg-[var(--bg)]/55 py-5 backdrop-blur-md"
    >
      <div className="marquee-track flex w-max items-center gap-4 pr-4">
        {row.map((name, idx) => (
          <span
            key={`${name}-${idx}`}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)]/80 px-4 py-2 font-tech text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
          >
            <TechLogo name={name} className="h-4 w-4 shrink-0" />
            <span>{name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
