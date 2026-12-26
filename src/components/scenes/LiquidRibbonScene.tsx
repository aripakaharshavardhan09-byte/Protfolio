"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";

function buildRibbonGeometry(
  curvePoints: THREE.Vector3[],
  width: number,
  segments: number,
  twist: number,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = curve.getPoint(t);
    const tangent = curve.getTangent(t).normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, up).normalize();
    if (binormal.lengthSq() < 0.001) {
      binormal.set(1, 0, 0);
    }
    const normal = new THREE.Vector3().crossVectors(binormal, tangent).normalize();

    const angle = (t - 0.5) * twist;
    const side = binormal
      .clone()
      .multiplyScalar(Math.cos(angle))
      .add(normal.clone().multiplyScalar(Math.sin(angle)))
      .normalize();

    // Soft taper at ends so the ribbon reads as a sculptural sheet
    const taper = 0.45 + 0.55 * Math.sin(t * Math.PI);
    const halfW = (width * taper) / 2;

    const left = point.clone().addScaledVector(side, -halfW);
    const right = point.clone().addScaledVector(side, halfW);

    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    uvs.push(0, t, 1, t);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function LiquidRibbons({
  pointerRef,
  animateMotion,
  theme,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  animateMotion: boolean;
  theme: "dark" | "light";
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ribbonARef = useRef<THREE.Mesh>(null);
  const ribbonBRef = useRef<THREE.Mesh>(null);

  const geoA = useMemo(
    () =>
      buildRibbonGeometry(
        [
          new THREE.Vector3(-2.4, -1.2, -0.6),
          new THREE.Vector3(-1.0, 0.9, 0.4),
          new THREE.Vector3(0.4, 0.35, -0.3),
          new THREE.Vector3(1.6, 1.35, 0.5),
          new THREE.Vector3(2.5, -0.45, -0.4),
        ],
        0.95,
        84,
        1.55,
      ),
    [],
  );

  const geoB = useMemo(
    () =>
      buildRibbonGeometry(
        [
          new THREE.Vector3(-2.1, 0.85, -0.8),
          new THREE.Vector3(-0.6, -0.75, 0.25),
          new THREE.Vector3(0.85, -0.2, 0.6),
          new THREE.Vector3(2.0, 0.9, -0.35),
          new THREE.Vector3(2.6, 0.1, 0.25),
        ],
        0.72,
        84,
        -1.35,
      ),
    [],
  );

  useEffect(() => {
    return () => {
      geoA.dispose();
      geoB.dispose();
    };
  }, [geoA, geoB]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Max ~5 deg subtle pointer sensitivity
      const targetRy = pointerRef.current.x * 0.087;
      const targetRx = -pointerRef.current.y * 0.087;
      groupRef.current.rotation.y += (targetRy - groupRef.current.rotation.y) * Math.min(1, dt * 4);
      groupRef.current.rotation.x += (targetRx - groupRef.current.rotation.x) * Math.min(1, dt * 4);
      if (animateMotion) {
        groupRef.current.position.y = Math.sin(t * 0.6) * 0.14;
      }
    }
    if (animateMotion && ribbonARef.current && ribbonBRef.current) {
      ribbonARef.current.rotation.z = Math.sin(t * 0.45) * 0.06;
      ribbonBRef.current.rotation.z = Math.cos(t * 0.38) * 0.07;
    }
  });

  const violetColor = theme === "dark" ? "#a597f8" : "#7c6cf0";
  const tealColor = theme === "dark" ? "#56d7be" : "#22b89f";

  return (
    <group ref={groupRef}>
      <mesh ref={ribbonARef} geometry={geoA}>
        <meshPhysicalMaterial
          color={violetColor}
          emissive={violetColor}
          emissiveIntensity={theme === "dark" ? 0.22 : 0.1}
          metalness={0.18}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.12}
          transparent
          opacity={theme === "dark" ? 0.72 : 0.56}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={ribbonBRef} geometry={geoB} position={[0, -0.15, -0.35]}>
        <meshPhysicalMaterial
          color={tealColor}
          emissive={tealColor}
          emissiveIntensity={theme === "dark" ? 0.18 : 0.08}
          metalness={0.15}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.14}
          transparent
          opacity={theme === "dark" ? 0.62 : 0.46}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function RibbonCssFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px]"
    >
      <div
        className="absolute -left-10 top-6 h-48 w-[120%] -rotate-12 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, rgba(165,151,248,0.45), rgba(86,215,190,0.35), transparent)",
        }}
      />
      <div
        className="absolute -bottom-8 -right-8 h-44 w-[110%] rotate-12 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(86,215,190,0.38), rgba(165,151,248,0.3))",
        }}
      />
    </div>
  );
}

export function LiquidRibbonScene() {
  const { canRender3D, mode, motionEnabled, theme } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!canRender3D || mode === "lite") {
    return (
      <div ref={containerRef} className="pointer-events-none absolute inset-0">
        <RibbonCssFallback />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto absolute inset-0 overflow-hidden rounded-[30px]"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <CanvasErrorBoundary fallback={<RibbonCssFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 40 }}
          frameloop={inView && tabVisible ? "always" : "demand"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          aria-hidden="true"
        >
          <ambientLight intensity={theme === "dark" ? 0.65 : 0.95} />
          <directionalLight position={[4, 5, 5]} intensity={1.6} color="#f5f3ff" />
          <directionalLight position={[-5, -2, 3]} intensity={0.9} color="#56d7be" />
          <pointLight position={[2, -3, 2]} intensity={1.2} color="#a597f8" />
          <LiquidRibbons
            pointerRef={pointerRef}
            animateMotion={motionEnabled}
            theme={theme}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
