"use client";

export function MotionBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg)]"
    >
      {/* Slow drifting violet/teal liquid gradient mesh */}
      <div
        className="motion-mesh-a absolute -left-[12%] -top-[18%] h-[68vmax] w-[68vmax] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(165,151,248,0.42) 0%, rgba(165,151,248,0.08) 42%, transparent 70%)",
        }}
      />
      <div
        className="motion-mesh-b absolute -bottom-[20%] -right-[14%] h-[62vmax] w-[62vmax] rounded-full opacity-28 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(86,215,190,0.34) 0%, rgba(86,215,190,0.06) 45%, transparent 72%)",
        }}
      />
      {/* Subtle angled caustic light beams */}
      <div
        className="motion-caustic absolute left-[18%] top-[10%] h-[56vh] w-[42vw] rounded-full blur-[95px]"
        style={{
          background:
            "linear-gradient(120deg, rgba(165,151,248,0.16), rgba(86,215,190,0.12), transparent)",
        }}
      />
    </div>
  );
}
