interface SectionBackdropProps {
  variant: "home" | "about" | "skills" | "experience" | "projects" | "contact";
}

/**
 * Minimal universe-inspired ambient glows only — zero dense wireframe grids or distracting shapes.
 */
export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === "projects") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-45"
        style={{
          background:
            "radial-gradient(ellipse 52% 42% at 18% 35%, rgba(22,139,255,0.14), transparent 72%), radial-gradient(ellipse 46% 38% at 84% 70%, rgba(147,51,234,0.14), transparent 70%)",
        }}
      />
    );
  }

  if (variant === "contact") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(147,51,234,0.2), rgba(22,139,255,0.1) 48%, transparent 78%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35"
      style={{
        background:
          "radial-gradient(ellipse 48% 42% at 82% 36%, rgba(147,51,234,0.12), transparent 70%), radial-gradient(ellipse 44% 38% at 14% 72%, rgba(56,223,255,0.08), transparent 70%)",
      }}
    />
  );
}
