"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { AnimatePresence, motion } from "motion/react";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";

interface FaceMood {
  id: string;
  label: string;
  eyeColor: string;
  accentColor: string;
  coreColor: string;
  eyeScale: [number, number];
  wave?: boolean;
  victory?: boolean;
  spinBoost?: number;
  tiltZ?: number;
  bounce?: number;
  visorGlow: string;
}

const FACE_MOODS: FaceMood[] = [
  {
    id: "hello",
    label: "HELLO !!",
    eyeColor: "#22d3ee",
    accentColor: "#8b5cf6",
    coreColor: "#22d3ee",
    eyeScale: [1.15, 0.85],
    wave: true,
    spinBoost: 0.4,
    tiltZ: 0.08,
    bounce: 1.5,
    visorGlow: "rgba(34,211,238,0.55)",
  },
  {
    id: "aurora",
    label: "HELLO !! ✨",
    eyeColor: "#a78bfa",
    accentColor: "#22d3ee",
    coreColor: "#a78bfa",
    eyeScale: [1.28, 1.32],
    victory: true,
    spinBoost: 2.2,
    tiltZ: -0.1,
    bounce: 2.2,
    visorGlow: "rgba(139,92,246,0.7)",
  },
  {
    id: "pulse",
    label: "⚡ OVERDRIVE",
    eyeColor: "#f8fafc",
    accentColor: "#22d3ee",
    coreColor: "#22d3ee",
    eyeScale: [1.35, 0.62],
    wave: true,
    spinBoost: 3.4,
    tiltZ: 0.14,
    bounce: 3.2,
    visorGlow: "rgba(248,250,252,0.6)",
  },
  {
    id: "neon",
    label: "HELLO !! 💫",
    eyeColor: "#38bdf8",
    accentColor: "#c4b5fd",
    coreColor: "#8b5cf6",
    eyeScale: [1.12, 1.4],
    victory: true,
    spinBoost: 1.8,
    tiltZ: -0.12,
    bounce: 2.6,
    visorGlow: "rgba(56,189,248,0.7)",
  },
  {
    id: "violet",
    label: "AI ONLINE",
    eyeColor: "#c084fc",
    accentColor: "#22d3ee",
    coreColor: "#c084fc",
    eyeScale: [1.22, 0.5],
    wave: true,
    spinBoost: 2.8,
    tiltZ: 0.1,
    bounce: 2.0,
    visorGlow: "rgba(192,132,252,0.75)",
  },
];

function HeroRobotMesh({
  mood,
  tapBurst,
}: {
  mood: FaceMood | null;
  tapBurst: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const antennaOrbRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const coreOrbRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const visorLightRef = useRef<THREE.PointLight>(null);
  const elapsedRef = useRef(0);
  const blinkTimerRef = useRef(2.6);
  const spinVelRef = useRef(0);
  const lastBurstRef = useRef(0);

  useFrame((ctx, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    if (tapBurst !== lastBurstRef.current) {
      lastBurstRef.current = tapBurst;
      spinVelRef.current = mood?.spinBoost ? mood.spinBoost * 2.1 : 2.6;
    }

    // Continuous smooth rotation around Y axis + playful tap spin boost!
    spinVelRef.current *= Math.pow(0.22, dt);
    if (rootRef.current) {
      const bobSpeed = mood ? 2.4 + (mood.bounce ?? 0) : 1.9;
      const bobAmp = mood ? 0.1 : 0.07;
      rootRef.current.position.y = Math.sin(t * bobSpeed) * bobAmp - 0.12;
      rootRef.current.rotation.y += dt * (0.48 + spinVelRef.current);
    }

    // Head tracks pointer smoothly with expressive tilt
    if (headRef.current) {
      const px = ctx.pointer.x;
      const py = ctx.pointer.y;
      headRef.current.rotation.y += (px * 0.35 - headRef.current.rotation.y) * 0.1;
      headRef.current.rotation.x += (-py * 0.18 - headRef.current.rotation.x) * 0.1;
      const targetZ = mood?.tiltZ ? Math.sin(t * 6) * mood.tiltZ : Math.sin(t * 1.1) * 0.04;
      headRef.current.rotation.z += (targetZ - headRef.current.rotation.z) * 0.1;
    }

    // Natural blinking + dramatic expressive face lighting
    blinkTimerRef.current -= dt;
    let blinkScale = 1;
    if (blinkTimerRef.current <= 0) {
      if (blinkTimerRef.current > -0.14) blinkScale = 0.12;
      else blinkTimerRef.current = 2.6 + (Math.sin(t * 11.3) * 0.5 + 0.5) * 2.0;
    }

    const eyeColor = mood ? mood.eyeColor : "#22d3ee";
    const eyeSX = mood ? mood.eyeScale[0] : 1;
    const eyeSY = mood ? mood.eyeScale[1] * (blinkScale < 0.5 ? 0.25 : 1) : blinkScale;
    const eyeIntensity = mood ? 3.4 + Math.sin(t * 12) * 0.9 : 2.3;

    [leftEyeRef.current, rightEyeRef.current].forEach((eye) => {
      if (!eye) return;
      eye.scale.set(
        THREE.MathUtils.lerp(eye.scale.x, eyeSX, 0.2),
        THREE.MathUtils.lerp(eye.scale.y, eyeSY, 0.24),
        1,
      );
      const mat = eye.material as THREE.MeshStandardMaterial;
      mat.color.lerp(new THREE.Color(eyeColor), 0.18);
      mat.emissive.lerp(new THREE.Color(eyeColor), 0.18);
      mat.emissiveIntensity = eyeIntensity;
    });

    if (visorLightRef.current) {
      visorLightRef.current.color.lerp(new THREE.Color(eyeColor), 0.18);
      visorLightRef.current.intensity = mood ? 4.2 + Math.sin(t * 10) * 1.2 : 1.2;
    }

    // Arms: smooth wave or victory celebration!
    if (leftArmRef.current) {
      const targetZ = mood?.victory ? 2.25 + Math.sin(t * 8) * 0.18 : 0.22 + Math.sin(t * 1.8) * 0.06;
      leftArmRef.current.rotation.z += (targetZ - leftArmRef.current.rotation.z) * 0.15;
    }
    if (rightArmRef.current) {
      const targetZ = mood?.wave
        ? -2.05 + Math.sin(t * 11) * 0.36
        : mood?.victory
          ? -2.25 - Math.sin(t * 8) * 0.18
          : -0.22 - Math.sin(t * 1.8) * 0.06;
      rightArmRef.current.rotation.z += (targetZ - rightArmRef.current.rotation.z) * 0.16;
    }

    // Glowing antenna + chest core + rotating orbital base halo
    if (antennaOrbRef.current) {
      const mat = antennaOrbRef.current.material as THREE.MeshStandardMaterial;
      const target = mood ? mood.accentColor : "#8b5cf6";
      mat.emissive.lerp(new THREE.Color(target), 0.18);
      mat.emissiveIntensity = mood ? 3.2 + Math.sin(t * 10) * 0.8 : 1.9 + Math.sin(t * 4) * 0.5;
    }

    if (coreRingRef.current) {
      coreRingRef.current.rotation.z = t * (mood ? 3.8 : 1.1);
      const mat = coreRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissive.lerp(new THREE.Color(mood ? mood.coreColor : "#22d3ee"), 0.18);
      mat.emissiveIntensity = mood ? 3.2 : 2.1;
    }
    if (coreOrbRef.current) {
      const mat = coreOrbRef.current.material as THREE.MeshStandardMaterial;
      mat.emissive.lerp(new THREE.Color(mood ? mood.accentColor : "#8b5cf6"), 0.18);
      mat.emissiveIntensity = mood ? 3.2 : 1.9;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = -t * (mood ? 1.8 : 0.6);
    }
  });

  return (
    <group ref={rootRef} scale={0.94}>
      {/* Head assembly */}
      <group ref={headRef} position={[0, 0.68, 0]}>
        <mesh scale={[1.18, 0.96, 1.02]}>
          <sphereGeometry args={[0.72, 44, 36]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            metalness={0.44}
            roughness={0.13}
            clearcoat={1}
            clearcoatRoughness={0.07}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Recessed dark obsidian digital visor — pushed cleanly forward (zero z-fighting!) */}
        <mesh position={[0, -0.02, 0.54]} scale={[0.92, 0.58, 0.36]}>
          <sphereGeometry args={[0.66, 40, 32]} />
          <meshPhysicalMaterial
            color="#050508"
            metalness={0.72}
            roughness={0.06}
            clearcoat={1}
            clearcoatRoughness={0.03}
          />
        </mesh>

        {/* Local face illumination light triggered dramatically on multiple taps */}
        <pointLight ref={visorLightRef} position={[0, 0, 1.15]} color="#22d3ee" intensity={1.4} distance={3.4} decay={2} />

        {/* Expressive glowing digital eyes seated cleanly in front of the obsidian visor */}
        <mesh ref={leftEyeRef} position={[-0.22, -0.01, 0.78]} scale={[1, 1, 0.4]}>
          <capsuleGeometry args={[0.074, 0.11, 10, 18]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.4} roughness={0.08} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.22, -0.01, 0.78]} scale={[1, 1, 0.4]}>
          <capsuleGeometry args={[0.074, 0.11, 10, 18]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.4} roughness={0.08} />
        </mesh>

        {/* Side ear pods with cyan trim rings */}
        {[-0.84, 0.84].map((x, idx) => (
          <group key={x} position={[x, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.22, 0.16, 28]} />
              <meshPhysicalMaterial color="#e2e8f0" metalness={0.62} roughness={0.16} clearcoat={0.95} />
            </mesh>
            <mesh position={[0, idx === 0 ? 0.085 : -0.085, 0]}>
              <cylinderGeometry args={[0.145, 0.145, 0.04, 28]} />
              <meshStandardMaterial color="#0b0f19" metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, idx === 0 ? 0.092 : -0.092, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.15, 0.018, 12, 28]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
            </mesh>
          </group>
        ))}

        {/* Top antenna + glowing orb */}
        <mesh position={[0.42, 0.68, -0.1]} rotation={[0, 0, -0.18]}>
          <cylinderGeometry args={[0.022, 0.03, 0.48, 14]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh ref={antennaOrbRef} position={[0.465, 0.94, -0.1]}>
          <sphereGeometry args={[0.084, 24, 24]} />
          <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={1.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Dark obsidian neck joint */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.22, 28]} />
        <meshStandardMaterial color="#101018" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Rounded glossy pearl-silver torso */}
      <mesh position={[0, -0.34, 0]} scale={[1.05, 0.92, 0.92]}>
        <sphereGeometry args={[0.56, 40, 32]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          metalness={0.46}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.09}
        />
      </mesh>

      {/* Chest reactor core */}
      <group position={[0, -0.28, 0.51]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.165, 0.165, 0.05, 32]} />
          <meshStandardMaterial color="#050508" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh ref={coreRingRef} position={[0, 0, 0.03]}>
          <torusGeometry args={[0.115, 0.024, 12, 32]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.1} />
        </mesh>
        <mesh ref={coreOrbRef} position={[0, 0, 0.03]}>
          <sphereGeometry args={[0.058, 20, 20]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.9} />
        </mesh>
      </group>

      {/* Articulated left arm */}
      <group ref={leftArmRef} position={[-0.64, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 22, 22]} />
          <meshStandardMaterial color="#101018" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.06, -0.26, 0]} rotation={[0, 0, -0.18]}>
          <capsuleGeometry args={[0.118, 0.3, 14, 22]} />
          <meshPhysicalMaterial color="#f8fafc" metalness={0.44} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[-0.1, -0.22, 0.1]}>
          <sphereGeometry args={[0.044, 14, 14]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Articulated right arm */}
      <group ref={rightArmRef} position={[0.64, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 22, 22]} />
          <meshStandardMaterial color="#101018" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.06, -0.26, 0]} rotation={[0, 0, 0.18]}>
          <capsuleGeometry args={[0.118, 0.3, 14, 22]} />
          <meshPhysicalMaterial color="#f8fafc" metalness={0.44} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[0.1, -0.22, 0.1]}>
          <sphereGeometry args={[0.044, 14, 14]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Rounded feet */}
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} position={[x, -0.84, 0.05]} scale={[1.05, 0.62, 1.3]}>
          <sphereGeometry args={[0.2, 24, 18]} />
          <meshPhysicalMaterial color="#cbd5e1" metalness={0.5} roughness={0.18} clearcoat={0.95} />
        </mesh>
      ))}

      {/* Holographic orbital halo base ring */}
      <mesh ref={haloRef} position={[0, -1.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.78, 0.016, 12, 56]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.4}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export function RobotHeroCenterpiece() {
  const { motionEnabled } = usePreferences();
  const [moodIdx, setMoodIdx] = useState<number>(-1);
  const [tapBurst, setTapBurst] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const [webglOk] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")),
      );
    } catch {
      return false;
    }
  });
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const activeMood = moodIdx >= 0 ? FACE_MOODS[moodIdx % FACE_MOODS.length] : null;

  const handleTap = () => {
    const nextIdx = moodIdx < 0 ? 0 : (moodIdx + 1) % FACE_MOODS.length;
    setMoodIdx(nextIdx);
    setTapBurst((b) => b + 1);
    setBubble(FACE_MOODS[nextIdx].label);

    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setMoodIdx(-1);
      setBubble(null);
    }, 3200);
  };

  return (
    <div className="relative flex h-[340px] w-full items-center justify-center sm:h-[440px] lg:h-[520px]">
      {/* Speech bubble when tapped */}
      <AnimatePresence>
        {bubble && (
          <motion.div
            key={`${bubble}-${tapBurst}`}
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="pointer-events-none absolute -top-2 z-30 rounded-full border border-[#22d3ee]/65 bg-[#0a1020]/95 px-5 py-1.5 font-heading text-xs font-bold tracking-[0.14em] text-[#22d3ee] shadow-[0_0_28px_rgba(34,211,238,0.42)] backdrop-blur-md sm:top-0 sm:text-sm"
          >
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic face-lighting aura bursting behind the robot on multi-tap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] transition-all duration-500 sm:h-[360px] sm:w-[360px]"
        style={{
          background: activeMood
            ? `radial-gradient(circle, ${activeMood.visorGlow} 0%, rgba(139,92,246,0.34) 48%, transparent 78%)`
            : "radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(34,211,238,0.16) 52%, transparent 78%)",
        }}
      />

      {/* Frameless clickable container (NO square, NO visible circle border!) */}
      <button
        type="button"
        onClick={handleTap}
        aria-label="Interactive AHV 3D AI Robot — tap or click to say HELLO and cycle face lighting"
        className="relative z-10 h-full w-full cursor-pointer select-none border-0 bg-transparent p-0 outline-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
      >
        {webglOk && motionEnabled ? (
          <CanvasErrorBoundary fallback={null}>
            <Canvas
              dpr={[1, 1.75]}
              camera={{ position: [0, 0.15, 4.1], fov: 40 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              className="pointer-events-none h-full w-full"
            >
              <ambientLight intensity={0.78} color="#e2e8f0" />
              <directionalLight position={[-4, 5, 5]} intensity={2.4} color="#ffffff" />
              <directionalLight position={[4, 1, 3]} intensity={1.6} color="#8b5cf6" />
              <directionalLight position={[0, -2, 4]} intensity={1.3} color="#22d3ee" />
              <Environment resolution={128} frames={1}>
                <Lightformer form="rect" intensity={3.4} position={[-4, 4, 5]} scale={[6, 3, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={2.4} position={[4, 1, 3]} scale={[4, 4, 1]} color="#a78bfa" />
                <Lightformer form="rect" intensity={2.2} position={[0, -4, 3]} scale={[8, 1.5, 1]} color="#22d3ee" />
              </Environment>
              <HeroRobotMesh mood={activeMood} tapBurst={tapBurst} />
            </Canvas>
          </CanvasErrorBoundary>
        ) : (
          <svg viewBox="0 0 120 120" fill="none" className="mx-auto h-48 w-48 sm:h-64 sm:w-64" aria-hidden="true">
            <line x1="78" y1="26" x2="84" y2="10" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="85" cy="9" r="5" fill="#8b5cf6" />
            <rect x="24" y="26" width="72" height="50" rx="25" fill="#f8fafc" />
            <rect x="34" y="36" width="52" height="30" rx="13" fill="#050508" />
            <rect x="44" y="45" width="9" height="12" rx="4.5" fill="#22d3ee" />
            <rect x="67" y="45" width="9" height="12" rx="4.5" fill="#22d3ee" />
            <rect x="38" y="80" width="44" height="28" rx="14" fill="#e2e8f0" />
            <circle cx="60" cy="94" r="7" fill="#050508" stroke="#22d3ee" strokeWidth="2.5" />
          </svg>
        )}
      </button>
    </div>
  );
}
