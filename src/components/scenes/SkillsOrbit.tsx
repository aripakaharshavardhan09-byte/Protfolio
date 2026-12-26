"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { SceneFallback } from "@/components/scenes/SceneFallback";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface SkillsOrbitProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

const NODE_COLORS = [
  "#6ee7f9",
  "#3b82f6",
  "#818cf8",
  "#14b8a6",
  "#38bdf8",
  "#a78bfa",
  "#60a5fa",
];

function OrbitGroup({
  categories,
  activeCategory,
  onSelect,
  reducedMotion,
}: {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const count = categories.length;
    return categories.map((category, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const radius = 2.05;
      const y = Math.sin(angle * 2) * 0.45;
      return {
        category,
        position: [
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        color: NODE_COLORS[idx % NODE_COLORS.length],
      };
    });
  }, [categories]);

  useFrame((_state, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central hub */}
      <mesh>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1e40af"
          emissiveIntensity={0.6}
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>

      {/* Orbital guide ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.05, 0.012, 10, 72]} />
        <meshBasicMaterial color="#64748b" transparent opacity={0.4} />
      </mesh>

      {/* Skill category nodes */}
      {nodes.map((node) => {
        const isActive = node.category === activeCategory;
        return (
          <group key={node.category} position={node.position}>
            <mesh
              scale={isActive ? 1.4 : 1}
              onClick={() => onSelect(node.category)}
            >
              <dodecahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isActive ? 0.95 : 0.28}
                metalness={0.45}
                roughness={0.28}
              />
            </mesh>
            {isActive && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.42, 0.49, 28]} />
                <meshBasicMaterial color="#f1f4f8" side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function SkillsOrbit({
  categories,
  activeCategory,
  onSelect,
}: SkillsOrbitProps) {
  const { canRender3D, mode, prefersReducedMotion } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <SceneFallback label="Skill categories orbit diagram" variant="skills" />
  );

  if (!canRender3D) {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        {fallback}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_65%),var(--bg-elevated)]"
    >
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          key={resetKey}
          dpr={mode === "performance" ? 1 : [1, 1.5]}
          camera={{ position: [0, 2.0, 6.2], fov: 44 }}
          frameloop={inView ? "always" : "demand"}
          gl={{ antialias: mode !== "performance", alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 6, 5]} intensity={1.15} color="#f0f9ff" />
          <pointLight position={[-3, -2, 3]} intensity={0.7} color="#3b82f6" />
          <OrbitGroup
            categories={categories}
            activeCategory={activeCategory}
            onSelect={onSelect}
            reducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between px-4 text-[11px] font-mono text-[var(--text-muted)]">
        <span className="truncate pr-2">
          ACTIVE: {activeCategory.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="pointer-events-auto shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
        >
          Re-center
        </button>
      </div>
    </div>
  );
}
