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
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.38), transparent 55%), radial-gradient(circle at 20% 85%, rgba(34,211,238,0.22), transparent 55%), #050508",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: "#cbd5e1",
          }}
        >
          AHV
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.02 }}>
            Aripaka Harsha Vardhan
          </div>
          <div style={{ fontSize: 32, color: "#94a3b8" }}>
            AI &amp; ML Undergraduate | Aspiring Full-Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: 22, color: "#22d3ee" }}>
          <span>Warehouse Pro</span>
          <span>·</span>
          <span>CHATBOT+</span>
          <span>·</span>
          <span>SpinClean</span>
          <span>·</span>
          <span>NEON RUSH ARENA</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
