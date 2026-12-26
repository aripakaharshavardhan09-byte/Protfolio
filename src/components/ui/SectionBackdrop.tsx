interface SectionBackdropProps {
  variant: "home" | "about" | "skills" | "experience" | "projects" | "contact";
}

export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === "home") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.42]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,92,246,0.28) 1px, transparent 1px), linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px, 80px 80px, 80px 80px",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />
    );
  }

  if (variant === "about") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="animate-wave-shift pointer-events-none absolute bottom-0 left-0 z-0 h-56 w-[108%] opacity-[0.36]"
        fill="none"
      >
        <path
          d="M0 140 C240 40, 480 240, 720 130 C960 20, 1200 220, 1440 120"
          stroke="url(#aboutWaveA)"
          strokeWidth="1.5"
        />
        <path
          d="M0 185 C300 95, 560 250, 840 160 C1100 75, 1280 210, 1440 155"
          stroke="url(#aboutWaveB)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <defs>
          <linearGradient id="aboutWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="aboutWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#c0c0c0" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (variant === "skills") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.36]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(34,211,238,0.34) 1.2px, transparent 1.2px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />
    );
  }

  if (variant === "experience") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.34]"
        fill="none"
      >
        <g stroke="#8b5cf6" strokeWidth="1" className="animate-data-dash" strokeDasharray="10 14">
          <path d="M0 70 H260 L320 130 H1200" />
          <path d="M0 240 H540 L600 180 H1200" stroke="#22d3ee" />
          <path d="M0 360 H820 L880 300 H1200" />
        </g>
        <circle cx="320" cy="130" r="3.5" fill="#8b5cf6" />
        <circle cx="600" cy="180" r="3.5" fill="#22d3ee" />
        <circle cx="880" cy="300" r="3.5" fill="#c0c0c0" />
      </svg>
    );
  }

  if (variant === "projects") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.32]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139,92,246,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.38]"
      style={{
        background:
          "radial-gradient(ellipse 65% 55% at 50% 60%, rgba(139,92,246,0.28), rgba(34,211,238,0.12) 45%, transparent 78%)",
      }}
    />
  );
}
