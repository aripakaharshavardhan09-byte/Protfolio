interface SceneFallbackProps {
  label?: string;
  accent?: string;
  variant?: "neural" | "skills" | "rag" | "washer" | "car";
}

export function SceneFallback({
  label = "Interactive illustration",
  accent = "#3B82F6",
  variant = "neural",
}: SceneFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.16),transparent_65%),var(--bg-elevated)]"
      role="img"
      aria-label={label}
    >
      {/* Concentric geometric illustration */}
      <div className="relative flex h-56 w-56 items-center justify-center">
        <div
          className="animate-slow-spin absolute inset-0 rounded-full border border-dashed opacity-45"
          style={{ borderColor: accent }}
        />
        <div
          className="animate-slow-spin-reverse absolute inset-5 rounded-full border opacity-55"
          style={{ borderColor: "#6EE7F9" }}
        />
        <div
          className="animate-soft-float flex h-24 w-24 items-center justify-center rounded-2xl border shadow-2xl"
          style={{
            borderColor: "rgba(110,231,249,0.45)",
            background:
              "linear-gradient(135deg, rgba(59,130,246,0.28), rgba(110,231,249,0.08))",
          }}
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            {variant === "rag"
              ? "RAG"
              : variant === "washer"
                ? "SPIN"
                : variant === "car"
                  ? "ARENA"
                  : variant === "skills"
                    ? "STACK"
                    : "AI/ML"}
          </span>
        </div>
      </div>

      {/* Corner subtle grid dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(241,244,248,0.45) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <span className="sr-only">{label}</span>
    </div>
  );
}
