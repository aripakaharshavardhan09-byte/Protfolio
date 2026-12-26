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

interface NeuralEdge {
  from: THREE.Vector3;
  to: THREE.Vector3;
  speed: number;
  phase: number;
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
  grad.addColorStop(0.35, "rgba(255,255,255,0.75)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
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
    const count = isMobile ? 28 : 48;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 15,
          (rand() - 0.5) * 8.4,
          -2.4 - rand() * 4.8,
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
        if (pts[i].distanceTo(pts[j]) < 3.25) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
          if (edgeList.length < (isMobile ? 22 : 42)) {
            edgeList.push({
              from: pts[i],
              to: pts[j],
              speed: 0.16 + rand() * 0.24,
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
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.02;
      groupRef.current.position.y = Math.sin(t * 0.26) * 0.14;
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
      {/* Neuron nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={dark ? "#22d3ee" : "#6d28d9"}
          map={dotMap ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.22}
          sizeAttenuation
          transparent
          opacity={dark ? 0.54 : 0.3}
        />
      </points>
      {/* Synaptic connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={dark ? "#8b5cf6" : "#4f46e5"}
          transparent
          opacity={dark ? 0.24 : 0.14}
        />
      </lineSegments>
      {/* Traveling data-flow pulses */}
      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={dark ? "#cbd5e1" : "#0891b2"}
          map={dotMap ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.26}
          sizeAttenuation
          transparent
          opacity={dark ? 0.65 : 0.36}
        />
      </points>
    </group>
  );
}

function ProceduralWavePerspectiveGrid({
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
    const t = state.clock.elapsedTime * 0.58;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z =
        Math.sin(x * 0.38 + t) * 0.2 + Math.cos(y * 0.42 + t * 0.8) * 0.16;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  const dark = theme === "dark";

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2.3, 0, 0]}
      position={[0, -3.15, -4.0]}
    >
      <planeGeometry args={[28, 18, 30, 18]} />
      <meshBasicMaterial
        color={dark ? "#22d3ee" : "#6d28d9"}
        wireframe
        transparent
        opacity={dark ? 0.13 : 0.08}
      />
    </mesh>
  );
}

function FloatingAiGeometries({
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
  const sphereWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollProgress = Math.min(1.5, scrollRef.current / 1200);

    if (groupRef.current) {
      groupRef.current.position.y = scrollProgress * 0.85;
      groupRef.current.rotation.y +=
        (pointerRef.current.x * 0.12 - groupRef.current.rotation.y) * 0.035;
      groupRef.current.rotation.x +=
        (pointerRef.current.y * 0.06 - groupRef.current.rotation.x) * 0.035;
    }

    if (!motionEnabled) return;

    if (sphereWireRef.current) {
      sphereWireRef.current.rotation.y += dt * 0.08;
      sphereWireRef.current.rotation.x += dt * 0.04;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.12;
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.3) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.09;
      ring2Ref.current.rotation.y = Math.PI / 3.1 + Math.cos(t * 0.25) * 0.12;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.x += dt * 0.18;
      cubeRef.current.rotation.y -= dt * 0.14;
      cubeRef.current.position.y = -1.25 + Math.cos(t * 0.65) * 0.22;
    }
    if (octaRef.current) {
      octaRef.current.rotation.y += dt * 0.2;
      octaRef.current.position.y = 1.65 + Math.sin(t * 0.72) * 0.2;
    }
  });

  const dark = theme === "dark";

  return (
    <group ref={groupRef}>
      {/* Wireframe sphere representing AI globe/manifold behind hero */}
      <mesh ref={sphereWireRef} position={[2.8, 0.25, -2.6]}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial
          color={dark ? "#8b5cf6" : "#6d28d9"}
          wireframe
          transparent
          opacity={dark ? 0.22 : 0.12}
        />
      </mesh>

      {/* Concentric orbital torus rings */}
      <mesh ref={ring1Ref} position={[2.8, 0.25, -2.3]}>
        <torusGeometry args={[2.7, 0.014, 12, 96]} />
        <meshBasicMaterial
          color={dark ? "#22d3ee" : "#0891b2"}
          transparent
          opacity={dark ? 0.26 : 0.14}
        />
      </mesh>
      <mesh ref={ring2Ref} position={[2.8, 0.25, -2.5]}>
        <torusGeometry args={[3.15, 0.01, 12, 96]} />
        <meshBasicMaterial
          color={dark ? "#cbd5e1" : "#64748b"}
          transparent
          opacity={dark ? 0.2 : 0.12}
        />
      </mesh>

      {/* Floating metallic cube left mid-depth */}
      <mesh ref={cubeRef} position={[-3.3, -1.25, -2.8]}>
        <boxGeometry args={[0.52, 0.52, 0.52]} />
        <meshStandardMaterial
          color={dark ? "#cbd5e1" : "#64748b"}
          metalness={0.82}
          roughness={0.24}
          wireframe
          transparent
          opacity={dark ? 0.36 : 0.22}
        />
      </mesh>

      {/* Floating octahedron upper-left */}
      <mesh ref={octaRef} position={[-2.6, 1.65, -3.0]}>
        <octahedronGeometry args={[0.48, 0]} />
        <meshBasicMaterial
          color={dark ? "#22d3ee" : "#0891b2"}
          wireframe
          transparent
          opacity={dark ? 0.32 : 0.18}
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
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.014;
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
        size={0.11}
        sizeAttenuation
        transparent
        opacity={dark ? 0.42 : 0.22}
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
    const tx = pointerRef.current.x * 0.42;
    const ty = -pointerRef.current.y * 0.22;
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
        className="animate-mesh-shift absolute -left-[16%] -top-[18%] h-[62vmax] w-[62vmax] rounded-full opacity-28 blur-[125px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.42) 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-mesh-shift absolute -bottom-[20%] -right-[14%] h-[58vmax] w-[58vmax] rounded-full opacity-24 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.34) 0%, transparent 70%)",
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
            <ambientLight intensity={theme === "dark" ? 0.6 : 0.9} />
            <directionalLight position={[5, 6, 4]} intensity={1.25} color="#f8fafc" />
            <pointLight position={[-4, 2, 2]} intensity={0.85} color="#8b5cf6" />
            <pointLight position={[4, -2, 1]} intensity={0.75} color="#22d3ee" />
            <CameraRig pointerRef={pointerRef} />
            <NeuralNetworkWithPulses
              theme={theme}
              motionEnabled={motionEnabled}
              isMobile={isMobile}
            />
            <AmbientParticles
              count={isMobile ? 70 : 140}
              theme={theme}
              motionEnabled={motionEnabled}
            />
            <ProceduralWavePerspectiveGrid theme={theme} motionEnabled={motionEnabled} />
            <FloatingAiGeometries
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
