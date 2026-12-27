"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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

function AwakeningField({ exiting }: { exiting: boolean }) {
  const dustRef = useRef<THREE.Points>(null);
  const netRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => {
    return () => {
      sprite?.dispose();
    };
  }, [sprite]);

  const { initialPos, targetPos, count, netNodes, netLines } = useMemo(() => {
    const rand = seeded(4049);
    const n = 120;
    const init = new Float32Array(n * 3);
    const tgt = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 4.2 + rand() * 5.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      init[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      init[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      init[i * 3 + 2] = r * Math.cos(phi) - 2.2;

      tgt[i * 3] = (rand() - 0.5) * 4.4;
      tgt[i * 3 + 1] = (rand() - 0.5) * 2.0;
      tgt[i * 3 + 2] = (rand() - 0.5) * 1.4 - 1.2;
    }

    const nodeCount = 26;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 11,
          (rand() - 0.5) * 6.2,
          -2.4 - rand() * 3.8,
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
        if (pts[i].distanceTo(pts[j]) < 3.4) {
          segs.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return {
      initialPos: init,
      targetPos: tgt,
      count: n,
      netNodes: nn,
      netLines: new Float32Array(segs),
    };
  }, []);

  const initialBuffer = useMemo(() => new Float32Array(initialPos), [initialPos]);

  useFrame((state, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    // Phase 1->2 convergence (0.2s -> 1.6s), then gentle orbit/dispersion on exit
    const converge = Math.min(1, Math.max(0, (t - 0.15) / 1.45));
    const eased = 1 - Math.pow(1 - converge, 3);

    if (dustRef.current) {
      const attr = dustRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        if (exiting) {
          attr.setXYZ(i, attr.getX(i) * 1.035, attr.getY(i) * 1.035, attr.getZ(i));
        } else {
          const sx = initialPos[ix];
          const sy = initialPos[ix + 1];
          const sz = initialPos[ix + 2];
          attr.setXYZ(
            i,
            sx + (targetPos[ix] - sx) * eased,
            sy + (targetPos[ix + 1] - sy) * eased,
            sz + (targetPos[ix + 2] - sz) * eased,
          );
        }
      }
      attr.needsUpdate = true;
      dustRef.current.rotation.y = t * 0.12;
    }

    if (netRef.current) {
      netRef.current.rotation.y = t * 0.04;
      netRef.current.position.z = exiting ? -0.5 + 3 : Math.sin(t * 0.4) * 0.2;
    }

    // Subtle camera push-in on phase 5 transition
    const targetZ = exiting ? 3.8 : 5.8 - Math.min(0.6, t * 0.16);
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.08;
  });

  return (
    <>
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initialBuffer, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#22d3ee"
          map={sprite ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.18}
          sizeAttenuation
          transparent
          opacity={0.72}
        />
      </points>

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
          <lineBasicMaterial color="#8b5cf6" transparent opacity={0.22} />
        </lineSegments>
      </group>
    </>
  );
}

export function IntroScene({ exiting }: { exiting: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.8], fov: 48 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <AwakeningField exiting={exiting} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
