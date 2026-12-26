"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function NeuralNetworkGraph({
  theme,
  motionEnabled,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePositions, linePositions } = useMemo(() => {
    const rand = seeded(1337);
    const count = 42;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 14,
          (rand() - 0.5) * 7.5,
          -2.5 - rand() * 5.5,
        ),
      );
    }

    const nodes = new Float32Array(count * 3);
    pts.forEach((p, idx) => {
      nodes[idx * 3] = p.x;
      nodes[idx * 3 + 1] = p.y;
      nodes[idx * 3 + 2] = p.z;
    });

    const segments: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.1) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
        }
      }
    }

    return {
      nodePositions: nodes,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    if (!motionEnabled || !groupRef.current) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.025;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.16;
  });

  const nodeColor = theme === "dark" ? "#22d3ee" : "#6d28d9";
  const lineColor = theme === "dark" ? "#8b5cf6" : "#4f46e5";

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={nodeColor}
          size={0.095}
          sizeAttenuation
          transparent
          opacity={theme === "dark" ? 0.78 : 0.42}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={lineColor}
          transparent
          opacity={theme === "dark" ? 0.22 : 0.13}
        />
      </lineSegments>
    </group>
  );
}

function ParticleField({
  count,
  theme,
  motionEnabled,
  pointerRef,
}: {
  count: number;
  theme: "dark" | "light";
  motionEnabled: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const rand = seeded(9001);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 18;
      arr[i * 3 + 1] = (rand() - 0.5) * 11;
      arr[i * 3 + 2] = (rand() - 0.5) * 9 - 2;
    }
    return arr;
  }, [count]);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    if (motionEnabled) {
      ref.current.rotation.y += dt * 0.015;
    }
    const targetX = pointerRef.current.x * 0.35;
    const targetY = -pointerRef.current.y * 0.25;
    ref.current.position.x += (targetX - ref.current.position.x) * 0.04;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={theme === "dark" ? "#cbd5e1" : "#64748b"}
        size={0.036}
        sizeAttenuation
        transparent
        opacity={theme === "dark" ? 0.55 : 0.32}
      />
    </points>
  );
}

function ProceduralWaveGrid({
  theme,
  motionEnabled,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!motionEnabled || !meshRef.current) return;
    const geo = meshRef.current.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime * 0.65;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.42 + t) * 0.16 + Math.cos(y * 0.48 + t * 0.8) * 0.14;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2.25, 0, 0]}
      position={[0, -3.2, -3.8]}
    >
      <planeGeometry args={[24, 16, 28, 18]} />
      <meshBasicMaterial
        color={theme === "dark" ? "#3b82f6" : "#6d28d9"}
        wireframe
        transparent
        opacity={theme === "dark" ? 0.12 : 0.08}
      />
    </mesh>
  );
}

function FloatingGeometries({
  theme,
  motionEnabled,
  pointerRef,
  scrollRef,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const torus1Ref = useRef<THREE.Mesh>(null);
  const torus2Ref = useRef<THREE.Mesh>(null);
  const wireIcoRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollOffset = scrollRef.current * 0.002;

    if (orbitRef.current) {
      orbitRef.current.position.y = scrollOffset * 1.4;
      orbitRef.current.rotation.y +=
        (pointerRef.current.x * 0.14 - orbitRef.current.rotation.y) * 0.04;
      orbitRef.current.rotation.x +=
        (pointerRef.current.y * 0.08 - orbitRef.current.rotation.x) * 0.04;
    }

    if (!motionEnabled) return;

    if (torus1Ref.current) {
      torus1Ref.current.rotation.z += dt * 0.14;
      torus1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.35) * 0.12;
    }
    if (torus2Ref.current) {
      torus2Ref.current.rotation.z -= dt * 0.11;
      torus2Ref.current.rotation.y = Math.PI / 3.2 + Math.cos(t * 0.3) * 0.14;
    }
    if (wireIcoRef.current) {
      wireIcoRef.current.rotation.x += dt * 0.12;
      wireIcoRef.current.rotation.y += dt * 0.16;
      wireIcoRef.current.position.y = 1.9 + Math.sin(t * 0.65) * 0.2;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.x += dt * 0.22;
      cubeRef.current.rotation.y -= dt * 0.18;
      cubeRef.current.position.y = -1.2 + Math.cos(t * 0.7) * 0.22;
    }
    if (octaRef.current) {
      octaRef.current.rotation.y += dt * 0.25;
      octaRef.current.position.y = 1.2 + Math.sin(t * 0.8 + 1) * 0.18;
    }
    if (sphereRef.current) {
      sphereRef.current.position.y = -0.3 + Math.sin(t * 0.9 + 2) * 0.25;
    }
  });

  const dark = theme === "dark";

  return (
    <group ref={orbitRef}>
      {/* Rotating orbital torus rings behind right hero portrait zone */}
      <mesh ref={torus1Ref} position={[2.6, 0.2, -1.6]}>
        <torusGeometry args={[2.1, 0.018, 12, 96]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={dark ? 0.52 : 0.28}
        />
      </mesh>
      <mesh ref={torus2Ref} position={[2.6, 0.2, -1.8]}>
        <torusGeometry args={[2.55, 0.012, 12, 96]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={dark ? 0.34 : 0.22}
        />
      </mesh>

      {/* Wireframe icosahedron */}
      <mesh ref={wireIcoRef} position={[-3.4, 1.9, -2.8]}>
        <icosahedronGeometry args={[0.82, 0]} />
        <meshBasicMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={dark ? 0.32 : 0.2}
        />
      </mesh>

      {/* Small floating metallic cube */}
      <mesh ref={cubeRef} position={[-2.2, -1.2, -2.2]}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial
          color={dark ? "#cbd5e1" : "#64748b"}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={dark ? 0.72 : 0.45}
        />
      </mesh>

      {/* Floating cyan octahedron */}
      <mesh ref={octaRef} position={[4.5, 1.2, -2.6]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={dark ? 0.55 : 0.32}
        />
      </mesh>

      {/* Subtle violet glowing sphere */}
      <mesh ref={sphereRef} position={[0.4, -0.3, -2.9]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={dark ? 0.7 : 0.4}
        />
      </mesh>
    </group>
  );
}

function SceneCameraRig({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  useFrame((state) => {
    const targetX = pointerRef.current.x * 0.45;
    const targetY = pointerRef.current.y * 0.25;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.035;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.035;
    state.camera.lookAt(0, 0, -2);
  });
  return null;
}

function AmbientCssFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className="animate-mesh-shift absolute -left-[15%] -top-[18%] h-[65vmax] w-[65vmax] rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.45) 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-mesh-shift absolute -bottom-[20%] -right-[15%] h-[60vmax] w-[60vmax] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.38) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export function CinematicScene() {
  const { canRender3D, motionEnabled, theme } = usePreferences();
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };
    const onVis = () => setTabVisible(!document.hidden);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg)]"
    >
      {/* Atmospheric gradient lighting layer */}
      <AmbientCssFallback />

      {canRender3D && (
        <CanvasErrorBoundary fallback={<AmbientCssFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 48 }}
            frameloop={tabVisible ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={theme === "dark" ? 0.55 : 0.9} />
            <directionalLight position={[5, 6, 4]} intensity={1.3} color="#e0e7ff" />
            <pointLight position={[-4, 2, 2]} intensity={0.9} color="#8b5cf6" />
            <pointLight position={[4, -2, 1]} intensity={0.8} color="#22d3ee" />
            <SceneCameraRig pointerRef={pointerRef} />
            <NeuralNetworkGraph theme={theme} motionEnabled={motionEnabled} />
            <ParticleField
              count={150}
              theme={theme}
              motionEnabled={motionEnabled}
              pointerRef={pointerRef}
            />
            <ProceduralWaveGrid theme={theme} motionEnabled={motionEnabled} />
            <FloatingGeometries
              theme={theme}
              motionEnabled={motionEnabled}
              pointerRef={pointerRef}
              scrollRef={scrollRef}
            />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
