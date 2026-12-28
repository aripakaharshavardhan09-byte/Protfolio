"use client";

import { portfolio } from "@/lib/portfolio";

export function TechMarquee() {
  const allTech = Array.from(
    new Set([
      ...portfolio.skills.flatMap((g) => g.items.map((i) => i.name)),
      "Next.js",
      "Three.js",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Tailwind CSS",
    ]),
  );

  if (allTech.length === 0) return null;

  const rowA = [...allTech, ...allTech];
  const rowB = [...allTech.slice().reverse(), ...allTech.slice().reverse()];

  return (
    <div
      aria-label="Technology showcase ticker"
      className="marquee-mask relative z-10 overflow-hidden border-y border-[var(--glass-rim)] bg-[var(--bg)]/55 py-4 backdrop-blur-md"
    >
      <div className="flex flex-col gap-2.5">
        {/* Top row scrolling left */}
        <div className="marquee-track flex w-max items-center gap-6 pr-6">
          {rowA.map((item, idx) => (
            <span
              key={`a-${item}-${idx}`}
              className="inline-flex items-center gap-6 whitespace-nowrap font-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--cyan)] sm:text-[13px]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] opacity-75"
              />
            </span>
          ))}
        </div>

        {/* Bottom row scrolling right */}
        <div className="marquee-track-reverse flex w-max items-center gap-6 pr-6">
          {rowB.map((item, idx) => (
            <span
              key={`b-${item}-${idx}`}
              className="inline-flex items-center gap-6 whitespace-nowrap font-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--subtle)] transition-colors hover:text-[var(--violet)] sm:text-xs"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--violet)]/65"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
