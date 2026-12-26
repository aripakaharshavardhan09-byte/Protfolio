import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.35), transparent 55%), #08090d",
          color: "#f1f4f8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            letterSpacing: "0.18em",
            color: "#6ee7f9",
          }}
        >
          HARSHA — BEYOND THE CODE
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
            ARIPAKA HARSHA VARDHAN
          </div>
          <div style={{ fontSize: 32, color: "#b6c2d2" }}>
            AI &amp; ML Undergraduate | Aspiring Full-Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: "24px", fontSize: 22, color: "#94a3b8" }}>
          <span>CHATBOT+ (RAG)</span>
          <span>·</span>
          <span>SpinClean</span>
          <span>·</span>
          <span>NEON RUSH ARENA (3D)</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
