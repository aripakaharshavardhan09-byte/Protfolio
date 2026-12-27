"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function CenteredWireGlobe({
  theme,
  motionEnabled,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (!motionEnabled) return;
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.14;
      outerRef.current.rotation.x += dt * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.1;
    }
  });

  const dark = theme === "dark";

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.95, 2]} />
        <meshBasicMaterial
          color={dark ? "#8b5cf6" : "#6d28d9"}
          wireframe
          transparent
          opacity={dark ? 0.34 : 0.18}
        />
      </mesh>
      <mesh ref={innerRef} scale={0.78}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial
          color={dark ? "#22d3ee" : "#0891b2"}
          wireframe
          transparent
          opacity={dark ? 0.2 : 0.12}
        />
      </mesh>
    </group>
  );
}

function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="h-full w-full opacity-25"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="160" cy="160" r="126" stroke="#8b5cf6" strokeWidth="0.9" strokeDasharray="4 6" />
      <ellipse cx="160" cy="160" rx="126" ry="52" stroke="#22d3ee" strokeWidth="0.8" />
      <ellipse cx="160" cy="160" rx="52" ry="126" stroke="#8b5cf6" strokeWidth="0.8" />
    </svg>
  );
}

export function GlobeBehindPortrait() {
  const { canRender3D, motionEnabled, theme } = usePreferences();
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[48%] z-0 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 sm:h-[430px] sm:w-[430px] lg:h-[470px] lg:w-[470px]"
    >
      {canRender3D ? (
        <CanvasErrorBoundary fallback={<GlobeFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.1], fov: 46 }}
            frameloop={tabVisible ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <CenteredWireGlobe theme={theme} motionEnabled={motionEnabled} />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <GlobeFallback />
      )}
    </div>
  );
}
