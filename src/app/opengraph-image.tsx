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
            "radial-gradient(circle at 82% 20%, rgba(165,151,248,0.34), transparent 55%), radial-gradient(circle at 18% 85%, rgba(86,215,190,0.22), transparent 55%), #101019",
          color: "#f6f4ff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.12em",
            color: "#a597f8",
          }}
        >
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
            ARIPAKA HARSHA VARDHAN
          </div>
          <div style={{ fontSize: 32, color: "#b6b7c9" }}>
            AI &amp; ML Undergraduate | Aspiring Full-Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: 22, color: "#56d7be" }}>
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
