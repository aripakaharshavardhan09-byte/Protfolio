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
            <svg width="116" height="48" viewBox="0 0 116 48" fill="none">
              <defs>
                <linearGradient id="ogChrome" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="108" y2="40">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="38%" stopColor="#CBD5E1" />
                  <stop offset="72%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
                <linearGradient id="ogEnergy" gradientUnits="userSpaceOnUse" x1="14" y1="26" x2="68" y2="26">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#C0C0C0" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
              <path d="M8 40 L22 8 L36 40" stroke="url(#ogChrome)" strokeWidth="5.4" strokeLinecap="butt" strokeLinejoin="bevel" />
              <path d="M14.2 27.5 L29.8 27.5" stroke="url(#ogEnergy)" strokeWidth="4.4" strokeLinecap="butt" />
              <path d="M44 8 L44 40" stroke="url(#ogChrome)" strokeWidth="5.4" strokeLinecap="butt" />
              <path d="M44 25 L68 25" stroke="url(#ogEnergy)" strokeWidth="4.4" strokeLinecap="butt" />
              <path d="M68 8 L68 40" stroke="url(#ogChrome)" strokeWidth="5.4" strokeLinecap="butt" />
              <path d="M68 8 L88 40 L108 8" stroke="url(#ogChrome)" strokeWidth="5.4" strokeLinecap="butt" strokeLinejoin="bevel" />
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
