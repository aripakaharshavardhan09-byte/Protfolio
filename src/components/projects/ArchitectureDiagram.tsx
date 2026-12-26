import { ArrowRight } from "lucide-react";

interface ArchitectureDiagramProps {
  steps: string[];
  label?: string;
}

export function ArchitectureDiagram({
  steps,
  label = "Simplified conceptual architecture diagram",
}: ArchitectureDiagramProps) {
  return (
    <div className="editorial-card rounded-2xl p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-[var(--text)]">
          Architecture Flow
        </h2>
        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {label}
        </span>
      </div>

      <ol className="flex flex-col items-stretch gap-3 md:flex-row md:flex-wrap md:items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex flex-1 items-center gap-3 md:min-w-[160px]">
            <div className="flex h-full w-full flex-col justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                Step 0{index + 1}
              </span>
              <span className="mt-1 text-sm font-medium text-[var(--text)]">
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-[var(--accent)] md:block"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
