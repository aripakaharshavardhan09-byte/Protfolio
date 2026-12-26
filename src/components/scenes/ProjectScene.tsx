"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { SceneFallback } from "@/components/scenes/SceneFallback";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function RagPanels({ activeStage, reducedMotion }: { activeStage: number; reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.25;
    }
    if (!reducedMotion && pulseRef.current) {
      const targetX = -2.1 + activeStage * 1.05;
      pulseRef.current.position.x += (targetX - pulseRef.current.position.x) * Math.min(1, dt * 5);
    }
  });

  const stageColors = ["#38bdf8", "#818cf8", "#2dd4bf", "#60a5fa", "#6ee7f9"];

  return (
    <group ref={groupRef}>
      {stageColors.map((color, idx) => {
        const x = -2.1 + idx * 1.05;
        const active = idx === activeStage;
        return (
          <group key={color} position={[x, active ? 0.25 : 0, active ? 0.25 : 0]}>
            <mesh>
              <boxGeometry args={[0.72, 1.05, 0.08]} />
              <meshStandardMaterial
                color={active ? color : "#1e293b"}
                emissive={color}
                emissiveIntensity={active ? 0.65 : 0.12}
                metalness={0.4}
                roughness={0.3}
              />
            </mesh>
          </group>
        );
      })}
      <mesh ref={pulseRef} position={[-2.1, -0.82, 0.35]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color="#6ee7f9" />
      </mesh>
    </group>
  );
}

function WashingMachineModel({
  stageIndex,
  reducedMotion,
}: {
  stageIndex: number;
  reducedMotion: boolean;
}) {
  const drumRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion && drumRef.current) {
      const speed = stageIndex >= 3 && stageIndex <= 4 ? 3.2 : 0.45;
      drumRef.current.rotation.z -= dt * speed;
    }
    if (!reducedMotion && bodyRef.current) {
      bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.35;
    }
  });

  return (
    <group ref={bodyRef} position={[0, -0.1, 0]}>
      {/* Cabinet */}
      <mesh>
        <boxGeometry args={[1.95, 2.25, 1.5]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.25} roughness={0.35} />
      </mesh>
      {/* Top control panel */}
      <mesh position={[0, 0.85, 0.76]}>
        <boxGeometry args={[1.82, 0.36, 0.08]} />
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Status LED */}
      <mesh position={[0.58, 0.85, 0.82]}>
        <sphereGeometry args={[0.07, 14, 14]} />
        <meshBasicMaterial color="#14b8a6" />
      </mesh>
      {/* Door frame */}
      <mesh position={[0, -0.12, 0.78]}>
        <torusGeometry args={[0.66, 0.09, 16, 42]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Rotating inner drum */}
      <group ref={drumRef} position={[0, -0.12, 0.72]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.58, 0.58, 0.14, 24]} />
          <meshStandardMaterial color="#0f172a" emissive="#0d9488" emissiveIntensity={0.4} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.28, Math.sin(angle) * 0.28, 0.08]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.18, 0.12, 0.08]} />
              <meshStandardMaterial color="#6ee7f9" emissive="#06b6d4" emissiveIntensity={0.5} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function RacingCarModel({
  steer,
  speed,
  orbitAngle,
  reducedMotion,
}: {
  steer: number;
  speed: number;
  orbitAngle: number;
  reducedMotion: boolean;
}) {
  const arenaRef = useRef<THREE.Group>(null);
  const carRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (arenaRef.current) {
      arenaRef.current.rotation.y += (orbitAngle - arenaRef.current.rotation.y) * 0.08;
    }
    if (!reducedMotion && carRef.current) {
      progressRef.current += dt * (0.4 + speed * 0.9);
      const a = progressRef.current;
      const laneOffset = steer * 0.36;
      const rx = 2.05 + laneOffset;
      const rz = 1.35 + laneOffset * 0.7;
      carRef.current.position.set(Math.cos(a) * rx, 0.18, Math.sin(a) * rz);
      carRef.current.rotation.y = -a;
    }
  });

  return (
    <group ref={arenaRef}>
      {/* Miniature procedural oval track */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 1.0, 1]}>
        <ringGeometry args={[0.92, 1.82, 48]} />
        <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.2} />
      </mesh>
      {/* Inner neon curb */}
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.5, 1.0, 1]} position={[0, 0.02, 0]}>
        <torusGeometry args={[0.92, 0.035, 10, 48]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
      {/* Outer neon curb */}
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.5, 1.0, 1]} position={[0, 0.02, 0]}>
        <torusGeometry args={[1.82, 0.035, 10, 48]} />
        <meshBasicMaterial color="#f43f5e" />
      </mesh>

      {/* Low-poly sports car */}
      <group ref={carRef} position={[2.05, 0.18, 0]}>
        {/* Chassis */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.36, 0.15, 0.76]} />
          <meshStandardMaterial color="#06b6d4" emissive="#0891b2" emissiveIntensity={0.35} metalness={0.65} roughness={0.22} />
        </mesh>
        {/* Cabin */}
        <mesh position={[0, 0.21, -0.04]}>
          <boxGeometry args={[0.28, 0.14, 0.36]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.1} />
        </mesh>
        {/* Rear wing */}
        <mesh position={[0, 0.25, -0.34]}>
          <boxGeometry args={[0.42, 0.04, 0.12]} />
          <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={0.45} />
        </mesh>
        {/* Headlights */}
        <mesh position={[-0.12, 0.1, 0.39]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
        <mesh position={[0.12, 0.1, 0.39]}>
          <boxGeometry args={[0.08, 0.04, 0.02]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      </group>
    </group>
  );
}

export function ProjectScene({
  variant,
  stageIndex = 0,
  steer = 0,
  speed = 0.5,
  paused = false,
}: {
  variant: "rag" | "washer" | "car";
  stageIndex?: number;
  steer?: number;
  speed?: number;
  paused?: boolean;
}) {
  const { canRender3D, mode, prefersReducedMotion } = usePreferences();
  const [orbitAngle, setOrbitAngle] = useState(0);

  const fallback = (
    <SceneFallback
      variant={variant}
      accent={variant === "washer" ? "#14b8a6" : variant === "car" ? "#06b6d4" : "#38bdf8"}
      label={`3D conceptual illustration for ${variant}`}
    />
  );

  if (!canRender3D) {
    return <div className="h-full w-full">{fallback}</div>;
  }

  const cameraPos: [number, number, number] =
    variant === "car"
      ? [0, 3.2, 4.9]
      : variant === "washer"
        ? [0, 0.3, 4.4]
        : [0, 0.25, 5.2];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.14),transparent_65%),var(--bg-elevated)]">
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          dpr={mode === "performance" ? 1 : [1, 1.5]}
          camera={{ position: cameraPos, fov: 44 }}
          frameloop={paused ? "demand" : "always"}
          gl={{ antialias: mode !== "performance", alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 6, 4]} intensity={1.25} color="#f8fafc" />
          <pointLight position={[-4, 2, -2]} intensity={0.7} color="#06b6d4" />
          {variant === "rag" && (
            <RagPanels activeStage={stageIndex} reducedMotion={prefersReducedMotion || paused} />
          )}
          {variant === "washer" && (
            <WashingMachineModel stageIndex={stageIndex} reducedMotion={prefersReducedMotion || paused} />
          )}
          {variant === "car" && (
            <RacingCarModel
              steer={steer}
              speed={speed}
              orbitAngle={orbitAngle}
              reducedMotion={prefersReducedMotion || paused}
            />
          )}
        </Canvas>
      </CanvasErrorBoundary>

      {variant === "car" && (
        <div className="absolute right-3 top-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => setOrbitAngle((a) => a - 0.5)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            ↺ Orbit
          </button>
          <button
            type="button"
            onClick={() => setOrbitAngle(0)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setOrbitAngle((a) => a + 0.5)}
            className="rounded-md border border-[var(--border)] bg-[var(--bg-glass)] px-2 py-1 text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            Orbit ↻
          </button>
        </div>
      )}
    </div>
  );
}
