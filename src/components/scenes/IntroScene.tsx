"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createGlowSprite(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.32, "rgba(255,255,255,0.65)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Converts SVG polygon points (viewBox 144x56) into centered 3D Three.js Shape */
function makeShape(points: Array<[number, number]>, scale = 0.044): THREE.Shape {
  const cx = 72.5;
  const cy = 28;
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => {
    const sx = (x - cx) * scale;
    const sy = -(y - cy) * scale;
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  });
  shape.closePath();
  return shape;
}

const EXTRUDE_SETTINGS: THREE.ExtrudeGeometryOptions = {
  depth: 0.16,
  bevelEnabled: true,
  bevelThickness: 0.11,
  bevelSize: 0.032,
  bevelSegments: 1,
  curveSegments: 1,
};

interface PieceDef {
  id: string;
  points: Array<[number, number]>;
  color: string;
  emissive: string;
  emissiveIntensity: number;
  zOffset: number;
  startPos: [number, number, number];
  startRot: [number, number, number];
  delay: number;
}

const LOGO_PIECES: PieceDef[] = [
  {
    id: "A",
    points: [
      [8, 45],
      [16.5, 45],
      [32, 16.5],
      [47.5, 45],
      [56, 45],
      [32, 4],
    ],
    color: "#ffffff",
    emissive: "#f8fafc",
    emissiveIntensity: 0.05,
    zOffset: 0,
    startPos: [-2.4, 0.7, 1.8],
    startRot: [0.3, -0.65, -0.2],
    delay: 0.1,
  },
  {
    id: "H-left",
    points: [
      [57, 11],
      [65.5, 11],
      [65.5, 45],
      [57, 45],
    ],
    color: "#f1f5f9",
    emissive: "#cbd5e1",
    emissiveIntensity: 0.04,
    zOffset: 0,
    startPos: [-0.7, 1.8, 1.2],
    startRot: [-0.35, 0.35, 0.14],
    delay: 0.24,
  },
  {
    id: "H-bar",
    points: [
      [65, 24.4],
      [86, 24.4],
      [86, 31.2],
      [65, 31.2],
    ],
    color: "#e2e8f0",
    emissive: "#a78bfa",
    emissiveIntensity: 0.06,
    zOffset: -0.025,
    startPos: [0, -0.15, 2.4],
    startRot: [0.55, 0, -0.08],
    delay: 0.36,
  },
  {
    id: "H-right",
    points: [
      [85.5, 11],
      [94, 11],
      [94, 45],
      [85.5, 45],
    ],
    color: "#e2e8f0",
    emissive: "#8b5cf6",
    emissiveIntensity: 0.08,
    zOffset: 0,
    startPos: [0.7, -1.7, 1.4],
    startRot: [0.35, -0.3, -0.12],
    delay: 0.29,
  },
  {
    id: "V",
    points: [
      [94, 11],
      [102.5, 11],
      [112, 39.5],
      [128.5, 11],
      [137, 11],
      [112, 52],
    ],
    color: "#c4b5fd",
    emissive: "#8b5cf6",
    emissiveIntensity: 0.18,
    zOffset: 0.005,
    startPos: [2.4, 0.65, 1.9],
    startRot: [-0.3, 0.65, 0.18],
    delay: 0.42,
  },
];

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
}

function ExtrudedAhvLogo({ exiting }: { exiting: boolean }) {
  const { size, viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const pieceRefs = useRef<Array<THREE.Mesh | null>>([]);
  const elapsedRef = useRef(0);

  const geometries = useMemo(() => {
    return LOGO_PIECES.map((piece) => {
      const geo = new THREE.ExtrudeGeometry(makeShape(piece.points), EXTRUDE_SETTINGS);
      geo.computeVertexNormals();
      return geo;
    });
  }, []);

  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Exact logo world width is ~5.7 units at scale=1.0 -> fit cleanly inside viewport!
  const isPortrait = size.width / Math.max(size.height, 1) < 0.85;
  const maxLogoWorldWidth = isPortrait ? viewport.width * 0.78 : viewport.width * 0.36;
  const baseScale = Math.min(0.62, maxLogoWorldWidth / 5.75);
  const baseY = isPortrait ? 0.52 : 0.44;

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    LOGO_PIECES.forEach((piece, i) => {
      const mesh = pieceRefs.current[i];
      if (!mesh) return;
      const p = easeOutCubic((t - piece.delay) / 1.15);
      mesh.position.set(
        piece.startPos[0] * (1 - p),
        piece.startPos[1] * (1 - p),
        piece.startPos[2] * (1 - p) - 0.08 + piece.zOffset,
      );
      mesh.rotation.set(
        piece.startRot[0] * (1 - p),
        piece.startRot[1] * (1 - p),
        piece.startRot[2] * (1 - p),
      );
    });

    if (groupRef.current) {
      const settle = easeOutCubic(t / 1.85);
      groupRef.current.rotation.y = (1 - settle) * 0.24 + Math.sin(t * 0.7) * 0.02;
      groupRef.current.rotation.x = (1 - settle) * -0.1;
      const targetScale = exiting ? baseScale * 1.3 : baseScale * (0.94 + 0.06 * settle);
      groupRef.current.scale.setScalar(targetScale);
      groupRef.current.position.y = baseY;
    }

    // Sweeping diamond-edge studio highlight light across the chrome bevels
    if (sweepLightRef.current) {
      const sweep = Math.min(1, Math.max(0, (t - 1.2) / 1.45));
      sweepLightRef.current.position.x = -4.2 + sweep * 8.4;
      sweepLightRef.current.intensity = Math.sin(sweep * Math.PI) * 22;
    }
  });

  return (
    <>
      <pointLight ref={sweepLightRef} position={[-5, 1.4, 3.2]} color="#22d3ee" intensity={0} distance={14} decay={2} />
      <group ref={groupRef} position={[0, baseY, 0]}>
        {LOGO_PIECES.map((piece, i) => (
          <mesh
            key={piece.id}
            ref={(el) => {
              pieceRefs.current[i] = el;
            }}
            geometry={geometries[i]}
          >
            <meshPhysicalMaterial
              color={piece.color}
              metalness={0.96}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.08}
              reflectivity={1}
              emissive={piece.emissive}
              emissiveIntensity={piece.emissiveIntensity}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

function AwakeningEnvironment({ exiting }: { exiting: boolean }) {
  const { size } = useThree();
  const dustRef = useRef<THREE.Points>(null);
  const netRef = useRef<THREE.Group>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => {
    return () => {
      sprite?.dispose();
    };
  }, [sprite]);

  const { initialPos, targetPos, count, netNodes, netLines, shards } = useMemo(() => {
    const rand = seeded(7719);
    const n = 130;
    const init = new Float32Array(n * 3);
    const tgt = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 4.6 + rand() * 5.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      init[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      init[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      init[i * 3 + 2] = r * Math.cos(phi) - 2.6;

      tgt[i * 3] = (rand() - 0.5) * 6.8;
      tgt[i * 3 + 1] = (rand() - 0.5) * 3.8;
      tgt[i * 3 + 2] = (rand() - 0.5) * 2.4 - 1.8;
    }

    const nodeCount = 26;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 12,
          (rand() - 0.5) * 7,
          -2.8 - rand() * 4.2,
        ),
      );
    }
    const nn = new Float32Array(nodeCount * 3);
    pts.forEach((p, idx) => {
      nn[idx * 3] = p.x;
      nn[idx * 3 + 1] = p.y;
      nn[idx * 3 + 2] = p.z;
    });
    const segs: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.6) {
          segs.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    const shardData = Array.from({ length: 14 }, (_, i) => ({
      pos: [
        (rand() - 0.5) * 9.5,
        (rand() - 0.5) * 5.2,
        -1.5 - rand() * 3.2,
      ] as [number, number, number],
      scale: 0.08 + rand() * 0.11,
      speed: 0.35 + (i % 4) * 0.18,
    }));

    return {
      initialPos: init,
      targetPos: tgt,
      count: n,
      netNodes: nn,
      netLines: new Float32Array(segs),
      shards: shardData,
    };
  }, []);

  const initialBuffer = useMemo(() => new Float32Array(initialPos), [initialPos]);

  useFrame((state, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    const converge = easeOutCubic((t - 0.1) / 1.5);

    if (dustRef.current) {
      const attr = dustRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        if (exiting) {
          attr.setXYZ(i, attr.getX(i) * 1.04, attr.getY(i) * 1.04, attr.getZ(i));
        } else {
          const sx = initialPos[ix];
          const sy = initialPos[ix + 1];
          const sz = initialPos[ix + 2];
          attr.setXYZ(
            i,
            sx + (targetPos[ix] - sx) * converge,
            sy + (targetPos[ix + 1] - sy) * converge,
            sz + (targetPos[ix + 2] - sz) * converge,
          );
        }
      }
      attr.needsUpdate = true;
      dustRef.current.rotation.y = t * 0.08;
    }

    if (netRef.current) {
      netRef.current.rotation.y = t * 0.035;
      netRef.current.position.z = exiting ? 1.8 : Math.sin(t * 0.35) * 0.25;
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.z = t * 0.04;
      shardsRef.current.children.forEach((child, idx) => {
        child.rotation.x += delta * shards[idx].speed;
        child.rotation.y += delta * shards[idx].speed * 0.8;
      });
    }

    // Responsive camera depth for portrait mobile vs desktop
    const isPortrait = size.width / Math.max(size.height, 1) < 0.85;
    const restZ = isPortrait ? 7.6 : 6.4;
    const targetZ = exiting ? 3.5 : restZ - Math.min(0.45, t * 0.12);
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.08;
  });

  return (
    <>
      <fog attach="fog" args={["#050508", 7, 17]} />
      <ambientLight intensity={0.28} color="#cbd5e1" />
      <directionalLight position={[-5, 6, 7]} intensity={3.2} color="#ffffff" />
      <directionalLight position={[5, -2, 4]} intensity={2.2} color="#8b5cf6" />
      <directionalLight position={[0, 4, -4]} intensity={1.8} color="#22d3ee" />

      {/* Offline studio reflections for crisp diamond-cut chrome bevels */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4.8} position={[-6, 5, 7]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3.6} position={[6, 2, 5]} scale={[6, 6, 1]} color="#a78bfa" />
        <Lightformer form="rect" intensity={2.8} position={[0, -5, 4]} scale={[12, 2, 1]} color="#22d3ee" />
        <Lightformer form="rect" intensity={2.5} position={[0, 7, 2]} scale={[14, 1.5, 1]} color="#f8fafc" />
      </Environment>

      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initialBuffer, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#22d3ee"
          map={sprite ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.17}
          sizeAttenuation
          transparent
          opacity={0.7}
        />
      </points>

      {/* Floating metallic diamond fragments */}
      <group ref={shardsRef}>
        {shards.map((s, idx) => (
          <mesh key={idx} position={s.pos} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#cbd5e1" : "#8b5cf6"}
              metalness={0.92}
              roughness={0.18}
              transparent
              opacity={0.62}
            />
          </mesh>
        ))}
      </group>

      {/* 3D Neural network structure */}
      <group ref={netRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[netNodes, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#8b5cf6"
            map={sprite ?? undefined}
            alphaTest={0.02}
            depthWrite={false}
            size={0.22}
            sizeAttenuation
            transparent
            opacity={0.55}
          />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[netLines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.24} />
        </lineSegments>
      </group>
    </>
  );
}

export function IntroScene({
  exiting,
  show3dLogo = true,
}: {
  exiting: boolean;
  show3dLogo?: boolean;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.6], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <AwakeningEnvironment exiting={exiting} />
          {show3dLogo && <ExtrudedAhvLogo exiting={exiting} />}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
