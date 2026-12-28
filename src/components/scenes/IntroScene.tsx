"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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
  grad.addColorStop(0.32, "rgba(255,255,255,0.62)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Custom GLSL shader for sculptural liquid-metal obsidian ribbons */
const RIBBON_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    float w1 = sin(p.x * 0.42 + uTime * 0.62 + uSeed) * 0.62;
    float w2 = cos(p.x * 0.85 - uTime * 0.44 + p.y * 0.9 + uSeed) * 0.24;
    float twist = sin(p.x * 0.24 + uTime * 0.3 + uSeed) * 0.42;
    p.y += w1 + w2 * 0.55;
    p.z += cos(p.x * 0.36 + uTime * 0.5 + uSeed) * 0.85 + p.y * twist * 0.25;

    vec4 worldPos = modelMatrix * vec4(p, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const RIBBON_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(vViewDir);
    float fresnel = pow(1.0 - max(abs(dot(n, v)), 0.0), 2.4);

    // Moving studio specular band across liquid-metal surface
    float band = pow(max(0.0, sin(vUv.x * 10.0 - uTime * 1.15) * 0.5 + 0.5), 5.0);
    float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float crossFade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);

    vec3 obsidian = vec3(0.035, 0.035, 0.065);
    vec3 platinum = vec3(0.92, 0.95, 0.99);
    vec3 tint = mix(uColorA, uColorB, vUv.x);

    vec3 col = mix(obsidian, tint, fresnel * 0.82);
    col += platinum * band * 0.38 * fresnel;
    col += tint * band * 0.25;

    float alpha = (0.28 + fresnel * 0.52) * edgeFade * crossFade * uReveal;
    gl_FragColor = vec4(col, alpha);
  }
`;

/** Custom GLSL shader for glowing holographic orbital energy trails */
const TRAIL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TRAIL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  void main() {
    float head = fract(uTime * 0.45);
    float dist = min(abs(vUv.x - head), 1.0 - abs(vUv.x - head));
    float pulse = exp(-dist * 11.0);
    float baseLine = 0.08;
    vec3 col = mix(uColorA, uColorB, vUv.x) * (0.55 + pulse * 2.2);
    float alpha = (baseLine + pulse * 0.9) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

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
  depth: 0.2,
  bevelEnabled: true,
  bevelThickness: 0.12,
  bevelSize: 0.032,
  bevelSegments: 2,
  curveSegments: 1,
};

interface PieceDef {
  id: string;
  points: Array<[number, number]>;
  frontColor: string;
  sideColor: string;
  emissive: string;
  emissiveIntensity: number;
  zOffset: number;
  startPos: [number, number, number];
  startRot: [number, number, number];
  delay: number;
}

// Finalized diamond-cut AHV monogram: A (no crossbar), H (internal bar only), connected H–V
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
    frontColor: "#ffffff",
    sideColor: "#334155",
    emissive: "#f8fafc",
    emissiveIntensity: 0.04,
    zOffset: 0,
    startPos: [-2.8, 0.85, 2.2],
    startRot: [0.32, -0.7, -0.2],
    delay: 0.45,
  },
  {
    id: "H-left",
    points: [
      [57, 11],
      [65.5, 11],
      [65.5, 45],
      [57, 45],
    ],
    frontColor: "#f8fafc",
    sideColor: "#2d3548",
    emissive: "#cbd5e1",
    emissiveIntensity: 0.04,
    zOffset: 0,
    startPos: [-0.8, 2.1, 1.5],
    startRot: [-0.36, 0.36, 0.14],
    delay: 0.58,
  },
  {
    id: "H-bar",
    points: [
      [65, 24.4],
      [86, 24.4],
      [86, 31.2],
      [65, 31.2],
    ],
    frontColor: "#e2e8f0",
    sideColor: "#2d3548",
    emissive: "#a78bfa",
    emissiveIntensity: 0.06,
    zOffset: -0.025,
    startPos: [0, -0.2, 2.8],
    startRot: [0.55, 0, -0.08],
    delay: 0.72,
  },
  {
    id: "H-right",
    points: [
      [85.5, 11],
      [94, 11],
      [94, 45],
      [85.5, 45],
    ],
    frontColor: "#e2e8f0",
    sideColor: "#2d3548",
    emissive: "#8b5cf6",
    emissiveIntensity: 0.08,
    zOffset: 0,
    startPos: [0.85, -1.9, 1.5],
    startRot: [0.35, -0.32, -0.12],
    delay: 0.64,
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
    frontColor: "#c4b5fd",
    sideColor: "#312e81",
    emissive: "#8b5cf6",
    emissiveIntensity: 0.16,
    zOffset: 0.005,
    startPos: [2.8, 0.75, 2.1],
    startRot: [-0.32, 0.7, 0.18],
    delay: 0.76,
  },
];

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
}

function ExtrudedAhvLogo({ exiting }: { exiting: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const cyanSweepRef = useRef<THREE.PointLight>(null);
  const violetSweepRef = useRef<THREE.PointLight>(null);
  const pieceRefs = useRef<Array<THREE.Mesh | null>>([]);
  const startWallRef = useRef<number | null>(null);

  const pieces = useMemo(() => {
    return LOGO_PIECES.map((def) => {
      const geo = new THREE.ExtrudeGeometry(makeShape(def.points), EXTRUDE_SETTINGS);
      geo.computeVertexNormals();
      const frontMat = new THREE.MeshPhysicalMaterial({
        color: def.frontColor,
        metalness: 0.98,
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.85,
        emissive: def.emissive,
        emissiveIntensity: def.emissiveIntensity,
      });
      const sideMat = new THREE.MeshStandardMaterial({
        color: def.sideColor,
        metalness: 0.92,
        roughness: 0.36,
        envMapIntensity: 1.1,
      });
      return { def, geo, mats: [frontMat, sideMat] };
    });
  }, []);

  useEffect(() => {
    return () => {
      pieces.forEach(({ geo, mats }) => {
        geo.dispose();
        mats.forEach((m) => m.dispose());
      });
    };
  }, [pieces]);

  useFrame((state) => {
    if (startWallRef.current === null) startWallRef.current = performance.now();
    const t = (performance.now() - startWallRef.current) / 1000;

    // Responsive world-space fitting read directly from useFrame state (avoids useThree HMR context split)
    const isPortrait = state.size.width / Math.max(state.size.height, 1) < 0.85;
    const maxLogoWorldWidth = isPortrait ? state.viewport.width * 0.78 : state.viewport.width * 0.36;
    const baseScale = Math.min(0.62, maxLogoWorldWidth / 5.75);
    const baseY = isPortrait ? 0.5 : 0.44;

    // 0.6s -> 1.5s Chrome Formation
    pieces.forEach(({ def }, i) => {
      const mesh = pieceRefs.current[i];
      if (!mesh) return;
      const p = easeOutCubic((t - def.delay) / 0.88);
      mesh.position.set(
        def.startPos[0] * (1 - p),
        def.startPos[1] * (1 - p),
        def.startPos[2] * (1 - p) - 0.1 + def.zOffset,
      );
      mesh.rotation.set(
        def.startRot[0] * (1 - p),
        def.startRot[1] * (1 - p),
        def.startRot[2] * (1 - p),
      );
    });

    if (groupRef.current) {
      const settle = easeOutCubic((t - 0.4) / 1.35);
      groupRef.current.rotation.y = (1 - settle) * 0.22 + Math.sin(t * 0.65) * 0.025;
      groupRef.current.rotation.x = (1 - settle) * -0.09;
      const targetScale = exiting ? baseScale * 1.34 : baseScale * (0.94 + 0.06 * settle);
      groupRef.current.scale.setScalar(targetScale);
      groupRef.current.position.y = baseY;
    }

    // 1.5s -> 2.3s Dual Cyan & Violet Signature Light Sweep across individual diamond facets
    const sweep = Math.min(1, Math.max(0, (t - 1.35) / 1.05));
    if (cyanSweepRef.current) {
      cyanSweepRef.current.position.x = -4.6 + sweep * 9.2;
      cyanSweepRef.current.intensity = Math.sin(sweep * Math.PI) * 26;
    }
    if (violetSweepRef.current) {
      violetSweepRef.current.position.x = 4.6 - sweep * 9.2;
      violetSweepRef.current.intensity = Math.sin(sweep * Math.PI) * 20;
    }
  });

  return (
    <>
      <pointLight ref={cyanSweepRef} position={[-4.5, 1.5, 3.0]} color="#22d3ee" intensity={0} distance={14} decay={2} />
      <pointLight ref={violetSweepRef} position={[4.5, -0.8, 2.8]} color="#8b5cf6" intensity={0} distance={14} decay={2} />
      <group ref={groupRef} position={[0, 0.44, 0]}>
        {pieces.map(({ def, geo, mats }, i) => (
          <mesh
            key={def.id}
            ref={(el) => {
              pieceRefs.current[i] = el;
            }}
            geometry={geo}
            material={mats}
          />
        ))}
      </group>
    </>
  );
}

function ObsidianArchitecture({ exiting }: { exiting: boolean }) {
  const motesRef = useRef<THREE.Points>(null);
  const prismsRef = useRef<THREE.Group>(null);
  const ribbonARef = useRef<THREE.Mesh>(null);
  const ribbonBRef = useRef<THREE.Mesh>(null);
  const trailARef = useRef<THREE.Mesh>(null);
  const trailBRef = useRef<THREE.Mesh>(null);
  const startWallRef = useRef<number | null>(null);
  const sprite = useMemo(() => createGlowSprite(), []);

  const ribbonMatA = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSeed: { value: 0.4 },
          uReveal: { value: 0 },
          uColorA: { value: new THREE.Color("#8b5cf6") },
          uColorB: { value: new THREE.Color("#22d3ee") },
        },
        vertexShader: RIBBON_VERT,
        fragmentShader: RIBBON_FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    [],
  );

  const ribbonMatB = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSeed: { value: 2.8 },
          uReveal: { value: 0 },
          uColorA: { value: new THREE.Color("#cbd5e1") },
          uColorB: { value: new THREE.Color("#8b5cf6") },
        },
        vertexShader: RIBBON_VERT,
        fragmentShader: RIBBON_FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    [],
  );

  const { trailGeoA, trailGeoB, trailMatA, trailMatB } = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, -0.6, -0.8),
      new THREE.Vector3(-1.8, 1.5, 0.9),
      new THREE.Vector3(1.6, -0.4, 1.2),
      new THREE.Vector3(4.0, 1.1, -1.0),
      new THREE.Vector3(-1.0, 0.9, -2.1),
    ], true);
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.8, -0.8, -1.0),
      new THREE.Vector3(1.2, 1.7, 0.5),
      new THREE.Vector3(-2.1, -0.5, 1.1),
      new THREE.Vector3(-3.9, 1.2, -0.8),
      new THREE.Vector3(0.8, -1.2, -1.8),
    ], true);

    return {
      trailGeoA: new THREE.TubeGeometry(curveA, 96, 0.016, 6, true),
      trailGeoB: new THREE.TubeGeometry(curveB, 96, 0.014, 6, true),
      trailMatA: new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uColorA: { value: new THREE.Color("#22d3ee") },
          uColorB: { value: new THREE.Color("#8b5cf6") },
        },
        vertexShader: TRAIL_VERT,
        fragmentShader: TRAIL_FRAG,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      trailMatB: new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 1.7 },
          uOpacity: { value: 0 },
          uColorA: { value: new THREE.Color("#8b5cf6") },
          uColorB: { value: new THREE.Color("#cbd5e1") },
        },
        vertexShader: TRAIL_VERT,
        fragmentShader: TRAIL_FRAG,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    };
  }, []);

  const { motesPos, prisms } = useMemo(() => {
    const rand = seeded(9021);
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 14;
      pos[i * 3 + 1] = (rand() - 0.5) * 8;
      pos[i * 3 + 2] = -1.2 - rand() * 5.2;
    }

    const prismList = [
      { pos: [-4.2, 1.8, -2.1] as [number, number, number], s: 0.44, speed: 0.25 },
      { pos: [4.3, 1.6, -2.6] as [number, number, number], s: 0.52, speed: -0.2 },
      { pos: [-3.4, -1.6, -1.9] as [number, number, number], s: 0.36, speed: 0.3 },
      { pos: [3.6, -1.4, -2.4] as [number, number, number], s: 0.4, speed: -0.28 },
      { pos: [-0.8, 2.5, -3.5] as [number, number, number], s: 0.32, speed: 0.22 },
      { pos: [1.2, -2.2, -3.1] as [number, number, number], s: 0.34, speed: -0.24 },
    ];
    return { motesPos: pos, prisms: prismList };
  }, []);

  useEffect(() => {
    return () => {
      sprite?.dispose();
      ribbonMatA.dispose();
      ribbonMatB.dispose();
      trailGeoA.dispose();
      trailGeoB.dispose();
      trailMatA.dispose();
      trailMatB.dispose();
    };
  }, [sprite, ribbonMatA, ribbonMatB, trailGeoA, trailGeoB, trailMatA, trailMatB]);

  useFrame((state, delta) => {
    if (startWallRef.current === null) startWallRef.current = performance.now();
    const t = (performance.now() - startWallRef.current) / 1000;

    // 0 -> 0.6s Obsidian Awakening
    const reveal = easeOutCubic(t / 0.75);
    const rA = ribbonARef.current?.material as THREE.ShaderMaterial | undefined;
    if (rA) {
      rA.uniforms.uTime.value = t;
      rA.uniforms.uReveal.value = exiting ? Math.max(0, reveal - 0.5) : reveal;
    }
    const rB = ribbonBRef.current?.material as THREE.ShaderMaterial | undefined;
    if (rB) {
      rB.uniforms.uTime.value = t * 0.92;
      rB.uniforms.uReveal.value = exiting ? Math.max(0, reveal - 0.5) : reveal * 0.85;
    }

    // 1.5s -> 2.2s Holographic Energy Trails activate around AHV
    const trailReveal = easeOutCubic((t - 1.25) / 0.75);
    const tA = trailARef.current?.material as THREE.ShaderMaterial | undefined;
    if (tA) {
      tA.uniforms.uTime.value = t;
      tA.uniforms.uOpacity.value = exiting ? 0 : trailReveal * 0.78;
    }
    const tB = trailBRef.current?.material as THREE.ShaderMaterial | undefined;
    if (tB) {
      tB.uniforms.uTime.value = t + 1.1;
      tB.uniforms.uOpacity.value = exiting ? 0 : trailReveal * 0.62;
    }

    if (prismsRef.current) {
      prismsRef.current.children.forEach((child, i) => {
        child.rotation.x += delta * prisms[i].speed;
        child.rotation.y += delta * prisms[i].speed * 0.85;
      });
    }

    if (motesRef.current) {
      motesRef.current.rotation.y = t * 0.028;
    }

    // Subtle pointer-responsive 3D parallax + responsive camera depth (via useFrame state)
    const isPortrait = state.size.width / Math.max(state.size.height, 1) < 0.85;
    const targetX = exiting ? 0 : state.pointer.x * (isPortrait ? 0.14 : 0.42);
    const targetY = exiting ? 0 : state.pointer.y * (isPortrait ? 0.1 : 0.22);
    const restZ = isPortrait ? 7.6 : 6.4;
    const targetZ = exiting ? 3.2 : restZ - Math.min(0.4, t * 0.09);

    state.camera.position.x += (targetX - state.camera.position.x) * 0.05;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.06;
    state.camera.lookAt(0, 0.12, 0);
  });

  return (
    <>
      <fog attach="fog" args={["#050508", 6.5, 18]} />
      <ambientLight intensity={0.34} color="#e2e8f0" />
      <directionalLight position={[-5, 6, 8]} intensity={3.8} color="#ffffff" />
      <directionalLight position={[5, -2, 5]} intensity={2.6} color="#8b5cf6" />
      <directionalLight position={[0, 4, -4]} intensity={2.2} color="#22d3ee" />

      {/* Offline studio environment for razor-sharp platinum/titanium reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5.2} position={[-6, 5, 7]} scale={[10, 3.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3.8} position={[6, 1.5, 5]} scale={[6, 6, 1]} color="#8b5cf6" />
        <Lightformer form="rect" intensity={3.2} position={[0, -4, 4]} scale={[14, 1.8, 1]} color="#22d3ee" />
        <Lightformer form="rect" intensity={2.6} position={[0, 7, 1]} scale={[14, 1.4, 1]} color="#f8fafc" />
      </Environment>

      {/* Flowing liquid-metal GLSL ribbons */}
      <mesh ref={ribbonARef} position={[0, 0.4, -3.2]} rotation={[0.18, -0.08, -0.08]} material={ribbonMatA}>
        <planeGeometry args={[22, 3.2, 140, 22]} />
      </mesh>
      <mesh ref={ribbonBRef} position={[0, -1.0, -4.4]} rotation={[-0.22, 0.12, 0.06]} material={ribbonMatB}>
        <planeGeometry args={[24, 2.8, 140, 20]} />
      </mesh>

      {/* Subtle obsidian black-glass horizon plane catching reflections */}
      <mesh position={[0, -2.55, -2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 18]} />
        <meshPhysicalMaterial
          color="#050508"
          metalness={0.92}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.18}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Holographic GLSL curved energy trails orbiting AHV */}
      <mesh ref={trailARef} geometry={trailGeoA} material={trailMatA} position={[0, 0.35, -0.25]} />
      <mesh ref={trailBRef} geometry={trailGeoB} material={trailMatB} position={[0, 0.35, -0.35]} />

      {/* Transparent dark glass prisms with crisp edge wireframes */}
      <group ref={prismsRef}>
        {prisms.map((p, idx) => (
          <group key={idx} position={p.pos} scale={p.s}>
            <mesh>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color="#0f172a"
                metalness={0.25}
                roughness={0.08}
                clearcoat={1}
                clearcoatRoughness={0.05}
                transparent
                opacity={0.34}
              />
            </mesh>
            <mesh scale={1.015}>
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? "#22d3ee" : "#8b5cf6"}
                wireframe
                transparent
                opacity={0.24}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Restrained atmospheric dust motes */}
      <points ref={motesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[motesPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#cbd5e1"
          map={sprite ?? undefined}
          alphaTest={0.02}
          depthWrite={false}
          size={0.11}
          sizeAttenuation
          transparent
          opacity={0.42}
        />
      </points>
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
          camera={{ position: [0, 0, 6.4], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
        >
          <ObsidianArchitecture exiting={exiting} />
          {show3dLogo && <ExtrudedAhvLogo exiting={exiting} />}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
