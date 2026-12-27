"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function createNodeDotTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.75)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function StylishGlobeAssembly({
  theme,
  motionEnabled,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const hexRef = useRef<THREE.Group>(null);
  const dotsRef = useRef<THREE.Points>(null);
  const dotMap = useMemo(() => createNodeDotTexture(), []);

  useEffect(() => {
    return () => {
      dotMap?.dispose();
    };
  }, [dotMap]);

  // Meridian vertex constellation nodes distributed around the enlarged sphere surface
  const nodePositions = useMemo(() => {
    const count = 34;
    const arr = new Float32Array(count * 3);
    const radius = 2.42;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      arr[i * 3] = Math.cos(theta) * r * radius;
      arr[i * 3 + 1] = y * radius;
      arr[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return arr;
  }, []);

  // Stylish hexagonal prism wireframe edges (NOT a semi-circle or plain ring)
  const hexEdges = useMemo(() => {
    const cyl = new THREE.CylinderGeometry(2.85, 2.85, 0.28, 6, 1, true);
    const edges = new THREE.EdgesGeometry(cyl);
    cyl.dispose();
    return edges;
  }, []);

  const octEdges = useMemo(() => {
    const oct = new THREE.OctahedronGeometry(2.95, 0);
    const edges = new THREE.EdgesGeometry(oct);
    oct.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      hexEdges.dispose();
      octEdges.dispose();
    };
  }, [hexEdges, octEdges]);

  useFrame((_state, delta) => {
    if (!motionEnabled) return;
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.14;
      outerRef.current.rotation.x += dt * 0.04;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.11;
      innerRef.current.rotation.z += dt * 0.03;
    }
    if (hexRef.current) {
      hexRef.current.rotation.z += dt * 0.07;
      hexRef.current.rotation.y -= dt * 0.04;
    }
    if (dotsRef.current) {
      dotsRef.current.rotation.y += dt * 0.14;
      dotsRef.current.rotation.x += dt * 0.04;
    }
  });

  const dark = theme === "dark";

  return (
    <group>
      {/* Enlarged outer AI wireframe globe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.35, 2]} />
        <meshBasicMaterial
          color={dark ? "#8b5cf6" : "#6d28d9"}
          wireframe
          transparent
          opacity={dark ? 0.36 : 0.2}
        />
      </mesh>

      {/* Inner cyan geodesic lattice */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.82, 1]} />
        <meshBasicMaterial
          color={dark ? "#22d3ee" : "#0891b2"}
          wireframe
          transparent
          opacity={dark ? 0.24 : 0.14}
        />
      </mesh>

      {/* Glowing node points across sphere surface */}
      <points ref={dotsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={dark ? "#cbd5e1" : "#6d28d9"}
          map={dotMap ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.22}
          sizeAttenuation
          transparent
          opacity={dark ? 0.72 : 0.38}
        />
      </points>

      {/* Stylish architectural hexagonal frame + diamond octahedron cage */}
      <group ref={hexRef} rotation={[Math.PI / 5, Math.PI / 7, 0.2]}>
        <lineSegments geometry={hexEdges}>
          <lineBasicMaterial
            color={dark ? "#22d3ee" : "#0891b2"}
            transparent
            opacity={dark ? 0.24 : 0.14}
          />
        </lineSegments>
        <lineSegments geometry={octEdges} rotation={[0.4, 0.7, 0.15]}>
          <lineBasicMaterial
            color={dark ? "#c0c0c0" : "#475569"}
            transparent
            opacity={dark ? 0.16 : 0.1}
          />
        </lineSegments>
      </group>
    </group>
  );
}

function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 360 360"
      className="h-full w-full opacity-28"
      fill="none"
      aria-hidden="true"
    >
      <polygon
        points="180,22 316,100 316,260 180,338 44,260 44,100"
        stroke="#8b5cf6"
        strokeWidth="1"
      />
      <polygon
        points="180,52 288,180 180,308 72,180"
        stroke="#22d3ee"
        strokeWidth="0.9"
        strokeDasharray="6 6"
      />
      <circle cx="180" cy="180" r="118" stroke="#c0c0c0" strokeWidth="0.7" strokeDasharray="3 7" />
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
      className="pointer-events-none absolute left-1/2 top-[48%] z-0 h-[410px] w-[410px] -translate-x-1/2 -translate-y-1/2 sm:h-[520px] sm:w-[520px] lg:h-[600px] lg:w-[600px]"
    >
      {canRender3D ? (
        <CanvasErrorBoundary fallback={<GlobeFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.8], fov: 48 }}
            frameloop={tabVisible ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <StylishGlobeAssembly theme={theme} motionEnabled={motionEnabled} />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <GlobeFallback />
      )}
    </div>
  );
}
