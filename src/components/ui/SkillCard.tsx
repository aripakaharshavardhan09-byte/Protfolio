import {
  Brain,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Wrench,
} from "lucide-react";
import { GlassSurface } from "@/components/ui/GlassSurface";
import type { SkillGroup } from "@/lib/schema";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  "Programming Languages": Code2,
  "Frontend Development": LayoutTemplate,
  "Backend Development": Server,
  Databases: Database,
  "AI/ML Fundamentals": Brain,
  Tools: Wrench,
};

export function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = CATEGORY_ICONS[group.category] ?? Code2;

  return (
    <GlassSurface interactive className="flex h-full flex-col p-6 sm:p-7">
      <div className="mb-5 flex items-center gap-3.5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-rim-strong)] bg-[var(--violet-soft)] text-[var(--violet)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text)]">
          {group.category}
        </h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="rounded-full border border-[var(--glass-rim)] bg-[var(--elevated)]/80 px-3.5 py-1.5 text-sm font-medium text-[var(--text)]"
          >
            {item.name}
            {item.level ? (
              <span className="ml-1.5 text-xs font-normal text-[var(--muted)]">
                ({item.level})
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </GlassSurface>
  );
}
