interface SectionBackdropProps {
  variant: "home" | "about" | "skills" | "experience" | "projects" | "contact";
}

export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === "home") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.26]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139,92,246,0.32) 1px, transparent 1px), linear-gradient(125deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px, 96px 96px",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 72% at 50% 45%, #000 28%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 82% 72% at 50% 45%, #000 28%, transparent 100%)",
        }}
      />
    );
  }

  if (variant === "about") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="animate-wave-shift pointer-events-none absolute bottom-0 left-0 z-0 h-52 w-[108%] opacity-[0.24]"
        fill="none"
      >
        <path
          d="M0 130 C260 35, 500 225, 760 120 C1020 15, 1220 205, 1440 115"
          stroke="url(#aboutWaveA)"
          strokeWidth="1.2"
        />
        <path
          d="M0 175 C320 90, 560 235, 860 155 C1120 75, 1290 200, 1440 150"
          stroke="url(#aboutWaveB)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <defs>
          <linearGradient id="aboutWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="aboutWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c0c0c0" stopOpacity="0.12" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (variant === "skills") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(34,211,238,0.34) 1px, transparent 1px), radial-gradient(rgba(139,92,246,0.22) 1px, transparent 1px)",
          backgroundSize: "52px 52px, 104px 104px",
          backgroundPosition: "0 0, 26px 26px",
          WebkitMaskImage:
            "radial-gradient(ellipse 74% 68% at 50% 50%, #000 26%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 74% 68% at 50% 50%, #000 26%, transparent 100%)",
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
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.22]"
        fill="none"
      >
        <g stroke="#8b5cf6" strokeWidth="1" className="animate-data-dash" strokeDasharray="10 16">
          <path d="M0 72 H280 L336 128 H1200" />
          <path d="M0 246 H560 L616 190 H1200" stroke="#22d3ee" />
          <path d="M0 364 H820 L876 308 H1200" />
        </g>
        <circle cx="336" cy="128" r="3" fill="#8b5cf6" />
        <circle cx="616" cy="190" r="3" fill="#22d3ee" />
        <circle cx="876" cy="308" r="3" fill="#c0c0c0" />
      </svg>
    );
  }

  if (variant === "projects") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, rgba(139,92,246,0.16) 1px, transparent 1px), linear-gradient(-45deg, rgba(34,211,238,0.12) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.26]"
      style={{
        background:
          "radial-gradient(ellipse 62% 52% at 50% 60%, rgba(139,92,246,0.28), rgba(34,211,238,0.12) 45%, transparent 78%)",
      }}
    />
  );
}
