import { ArrowRight } from "lucide-react";
import { GlassSurface } from "@/components/ui/GlassSurface";

export function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <GlassSurface className="p-6 sm:p-8">
      <h2 className="mb-5 font-display text-lg font-semibold text-[var(--text)]">
        System Overview
      </h2>
      <ol className="flex flex-col items-stretch gap-3 md:flex-row md:flex-wrap md:items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex flex-1 items-center gap-3 md:min-w-[160px]">
            <div className="flex h-full w-full flex-col justify-center rounded-2xl border border-[var(--glass-rim)] bg-[var(--elevated)]/80 px-4 py-3.5">
              <span className="text-xs font-medium text-[var(--violet)]">
                {index + 1}
              </span>
              <span className="mt-1 text-sm font-medium text-[var(--text)]">
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-[var(--cyan)] md:block"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </GlassSurface>
  );
}
