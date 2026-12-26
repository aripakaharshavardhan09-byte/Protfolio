"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { SceneFallback } from "@/components/scenes/SceneFallback";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function NeuralCoreMesh({
  particleCount,
  reducedMotion,
  pointerRef,
}: {
  particleCount: number;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const rand = seededRandom(42);
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.65 + rand() * 1.15;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [particleCount]);

  useEffect(() => {
    const pts = particlesRef.current;
    return () => {
      pts?.geometry.dispose();
    };
  }, []);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetX = pointerRef.current.y * 0.25;
      const targetY = pointerRef.current.x * 0.35;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
      if (reducedMotion) {
        groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
      } else {
        groupRef.current.rotation.y += dt * 0.16 + (targetY - groupRef.current.rotation.y) * 0.025;
      }
    }
    if (!reducedMotion) {
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += dt * 0.22;
        ring1Ref.current.rotation.x = Math.PI / 2.6;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= dt * 0.18;
        ring2Ref.current.rotation.y = Math.PI / 3.4;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.y -= dt * 0.06;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glowing inner core */}
      <mesh>
        <icosahedronGeometry args={[0.88, 1]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.65}
          metalness={0.7}
          roughness={0.22}
          flatShading
        />
      </mesh>

      {/* Wireframe neural shell */}
      <mesh scale={1.18}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#6ee7f9" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Orbit ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.014, 12, 96]} />
        <meshBasicMaterial color="#93c5fd" transparent opacity={0.75} />
      </mesh>

      {/* Orbit ring 2 */}
      <mesh ref={ring2Ref} rotation={[0.45, Math.PI / 3.4, 0]}>
        <torusGeometry args={[2.02, 0.01, 12, 96]} />
        <meshBasicMaterial color="#6ee7f9" transparent opacity={0.48} />
      </mesh>

      {/* Orbiting nodes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#bae6fd"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.85}
        />
      </points>
    </group>
  );
}

export function NeuralCore() {
  const { canRender3D, mode, prefersReducedMotion, theme } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [paused, setPaused] = useState(false);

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

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const fallback = (
    <SceneFallback label="Abstract blue-silver neural core illustration" variant="neural" />
  );

  if (!canRender3D) {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        {fallback}
      </div>
    );
  }

  const isPerformance = mode === "performance";
  const particleCount = isPerformance ? 90 : 210;
  const shouldAnimate = inView && tabVisible && !paused;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_65%),var(--bg-elevated)]"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          dpr={isPerformance ? 1 : [1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          frameloop={shouldAnimate ? "always" : "demand"}
          gl={{ antialias: !isPerformance, alpha: true, powerPreference: "high-performance" }}
          aria-label="Interactive 3D neural core visualization"
        >
          <ambientLight intensity={theme === "dark" ? 0.55 : 0.85} />
          <directionalLight position={[4, 5, 4]} intensity={1.3} color="#e0f2fe" />
          <pointLight position={[-4, -2, 3]} intensity={0.9} color="#3b82f6" />
          <NeuralCoreMesh
            particleCount={particleCount}
            reducedMotion={prefersReducedMotion}
            pointerRef={pointerRef}
          />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between px-4 text-[11px] font-mono text-[var(--text-muted)]">
        <span className="rounded-full bg-[var(--bg-glass)] px-2.5 py-0.5 backdrop-blur-sm">
          PROCEDURAL 3D CORE · MOVE TO ORBIT
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="pointer-events-auto rounded-full border border-[var(--border)] bg-[var(--bg-glass)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}
