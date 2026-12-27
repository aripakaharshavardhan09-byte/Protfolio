import { ImageResponse } from "next/og";
import { portfolio } from "@/lib/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const highlights = portfolio.projects.slice(0, 4).map((p) => p.name);
  const initials = portfolio.brand?.initials ?? portfolio.profile.displayName ?? "AHV";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.38), transparent 55%), radial-gradient(circle at 20% 85%, rgba(34,211,238,0.22), transparent 55%), #050508",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {initials.toUpperCase() === "AHV" ? (
            <svg width="168" height="65" viewBox="0 0 144 56" fill="none">
              <defs>
                <linearGradient id="ogS" gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="56" y2="45">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
                <linearGradient id="ogH" gradientUnits="userSpaceOnUse" x1="57" y1="11" x2="94" y2="45">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="52%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <linearGradient id="ogV" gradientUnits="userSpaceOnUse" x1="94" y1="11" x2="137" y2="52">
                  <stop offset="0%" stopColor="#E2E8F0" />
                  <stop offset="48%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              <polygon points="8,45 16.5,45 32,16.5 47.5,45 56,45 32,4" fill="url(#ogS)" />
              <polygon points="57,11 65.5,11 65.5,45 57,45" fill="url(#ogH)" />
              <polygon points="65.5,24.2 85.5,24.2 85.5,31.4 65.5,31.4" fill="url(#ogH)" />
              <polygon points="85.5,11 94,11 94,45 85.5,45" fill="url(#ogH)" />
              <polygon points="94,11 102.5,11 112,39.5 128.5,11 137,11 112,52" fill="url(#ogV)" />
            </svg>
          ) : (
            <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "0.18em", color: "#cbd5e1" }}>
              {initials}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.04 }}>
            {portfolio.profile.name}
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8" }}>
            {portfolio.profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", gap: "20px", fontSize: 22, color: "#22d3ee" }}>
          {highlights.map((name, i) => (
            <span key={name} style={{ display: "flex", gap: "20px" }}>
              {i > 0 ? <span style={{ color: "#8b5cf6" }}>·</span> : null}
              <span>{name}</span>
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
