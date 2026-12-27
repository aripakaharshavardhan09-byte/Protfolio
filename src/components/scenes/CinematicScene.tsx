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

function createCircleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.72)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface NeuralEdge {
  from: THREE.Vector3;
  to: THREE.Vector3;
  speed: number;
  phase: number;
}

function NeuralNetworkWithPulses({
  theme,
  motionEnabled,
  isMobile,
}: {
  theme: "dark" | "light";
  motionEnabled: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Points>(null);
  const dotMap = useMemo(() => createCircleTexture(), []);

  useEffect(() => {
    return () => {
      dotMap?.dispose();
    };
  }, [dotMap]);

  const { nodePositions, linePositions, edges } = useMemo(() => {
    const rand = seeded(2026);
    const count = isMobile ? 24 : 42;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 15.5,
          (rand() - 0.5) * 8.4,
          -2.5 - rand() * 5.0,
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
    const edgeList: NeuralEdge[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.15) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
          if (edgeList.length < (isMobile ? 16 : 32)) {
            edgeList.push({
              from: pts[i],
              to: pts[j],
              speed: 0.14 + rand() * 0.2,
              phase: rand(),
            });
          }
        }
      }
    }

    return {
      nodePositions: nodes,
      linePositions: new Float32Array(segments),
      edges: edgeList,
    };
  }, [isMobile]);

  const pulsePositions = useMemo(() => new Float32Array(edges.length * 3), [edges]);

  useFrame((state, delta) => {
    if (!motionEnabled) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.016;
      groupRef.current.position.y = Math.sin(t * 0.24) * 0.12;
    }
    if (pulseRef.current) {
      const attr = pulseRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const progress = (t * edge.speed + edge.phase) % 1;
        attr.setXYZ(
          i,
          edge.from.x + (edge.to.x - edge.from.x) * progress,
          edge.from.y + (edge.to.y - edge.from.y) * progress,
          edge.from.z + (edge.to.z - edge.from.z) * progress,
        );
      }
      attr.needsUpdate = true;
    }
  });

  const dark = theme === "dark";

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={dark ? "#22d3ee" : "#6d28d9"}
          map={dotMap ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.18}
          sizeAttenuation
          transparent
          opacity={dark ? 0.42 : 0.24}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={dark ? "#8b5cf6" : "#4f46e5"}
          transparent
          opacity={dark ? 0.16 : 0.1}
        />
      </lineSegments>
      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={dark ? "#cbd5e1" : "#0891b2"}
          map={dotMap ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.22}
          sizeAttenuation
          transparent
          opacity={dark ? 0.5 : 0.28}
        />
      </points>
    </group>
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
    const t = state.clock.elapsedTime * 0.52;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 0.36 + t) * 0.18 + Math.cos(y * 0.4 + t * 0.78) * 0.14);
    }
    pos.needsUpdate = true;
  });

  const dark = theme === "dark";

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.32, 0, 0]} position={[0, -3.2, -4.2]}>
      <planeGeometry args={[28, 18, 28, 16]} />
      <meshBasicMaterial
        color={dark ? "#22d3ee" : "#6d28d9"}
        wireframe
        transparent
        opacity={dark ? 0.095 : 0.06}
      />
    </mesh>
  );
}

function SubtleFloatingAccentPolyhedra({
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
  const groupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollProgress = Math.min(1.5, scrollRef.current / 1200);

    if (groupRef.current) {
      groupRef.current.position.y = scrollProgress * 0.65;
      groupRef.current.rotation.y +=
        (pointerRef.current.x * 0.09 - groupRef.current.rotation.y) * 0.03;
    }
    if (!motionEnabled) return;
    if (cubeRef.current) {
      cubeRef.current.rotation.x += dt * 0.15;
      cubeRef.current.rotation.y -= dt * 0.12;
      cubeRef.current.position.y = -1.25 + Math.cos(t * 0.6) * 0.2;
    }
    if (octaRef.current) {
      octaRef.current.rotation.y += dt * 0.18;
      octaRef.current.position.y = 1.7 + Math.sin(t * 0.68) * 0.18;
    }
  });

  const dark = theme === "dark";

  // Clean subtle geometric accents — NO torus semi-circles, globe is rendered dead-center behind portrait!
  return (
    <group ref={groupRef}>
      <mesh ref={cubeRef} position={[-3.4, -1.25, -3.0]}>
        <boxGeometry args={[0.48, 0.48, 0.48]} />
        <meshStandardMaterial
          color={dark ? "#cbd5e1" : "#64748b"}
          metalness={0.8}
          roughness={0.25}
          wireframe
          transparent
          opacity={dark ? 0.26 : 0.16}
        />
      </mesh>
      <mesh ref={octaRef} position={[-2.6, 1.7, -3.2]}>
        <octahedronGeometry args={[0.44, 0]} />
        <meshBasicMaterial
          color={dark ? "#22d3ee" : "#0891b2"}
          wireframe
          transparent
          opacity={dark ? 0.24 : 0.14}
        />
      </mesh>
    </group>
  );
}

function AmbientParticles({
  count,
  theme,
  motionEnabled,
}: {
  count: number;
  theme: "dark" | "light";
  motionEnabled: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const dotMap = useMemo(() => createCircleTexture(), []);

  useEffect(() => {
    return () => {
      dotMap?.dispose();
    };
  }, [dotMap]);

  const positions = useMemo(() => {
    const rand = seeded(777);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 20;
      arr[i * 3 + 1] = (rand() - 0.5) * 12;
      arr[i * 3 + 2] = (rand() - 0.5) * 10 - 2.5;
    }
    return arr;
  }, [count]);

  useFrame((_state, delta) => {
    if (!motionEnabled || !ref.current) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.012;
  });

  const dark = theme === "dark";

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={dark ? "#c0c0c0" : "#64748b"}
        map={dotMap ?? undefined}
        alphaTest={0.02}
        depthWrite={false}
        size={0.095}
        sizeAttenuation
        transparent
        opacity={dark ? 0.3 : 0.16}
      />
    </points>
  );
}

function CameraRig({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  useFrame((state) => {
    const tx = pointerRef.current.x * 0.36;
    const ty = -pointerRef.current.y * 0.18;
    state.camera.position.x += (tx - state.camera.position.x) * 0.03;
    state.camera.position.y += (ty - state.camera.position.y) * 0.03;
    state.camera.lookAt(0, 0, -2.5);
  });
  return null;
}

function CssAtmosphericFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        className="animate-mesh-shift absolute -left-[16%] -top-[18%] h-[60vmax] w-[60vmax] rounded-full opacity-22 blur-[125px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.38) 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-mesh-shift absolute -bottom-[20%] -right-[14%] h-[56vmax] w-[56vmax] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 70%)",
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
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
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <CssAtmosphericFallback />

      {canRender3D && (
        <CanvasErrorBoundary fallback={<CssAtmosphericFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.0], fov: 48 }}
            frameloop={tabVisible ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={theme === "dark" ? 0.55 : 0.9} />
            <directionalLight position={[5, 6, 4]} intensity={1.15} color="#f8fafc" />
            <pointLight position={[-4, 2, 2]} intensity={0.75} color="#8b5cf6" />
            <pointLight position={[4, -2, 1]} intensity={0.65} color="#22d3ee" />
            <CameraRig pointerRef={pointerRef} />
            <NeuralNetworkWithPulses
              theme={theme}
              motionEnabled={motionEnabled}
              isMobile={isMobile}
            />
            <AmbientParticles
              count={isMobile ? 55 : 110}
              theme={theme}
              motionEnabled={motionEnabled}
            />
            <ProceduralWaveGrid theme={theme} motionEnabled={motionEnabled} />
            <SubtleFloatingAccentPolyhedra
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
