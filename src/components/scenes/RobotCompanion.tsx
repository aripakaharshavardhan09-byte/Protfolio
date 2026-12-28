"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { AnimatePresence, motion } from "motion/react";
import * as THREE from "three";
import { CanvasErrorBoundary } from "@/components/scenes/CanvasErrorBoundary";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import {
  INTERACTION_CYCLE,
  ROBOT_SECTION_STATE,
  type RobotState,
} from "@/lib/robot-states";

function RobotMesh({ state }: { state: RobotState }) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const antennaOrbRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const blinkTimerRef = useRef(2.4);

  useFrame((ctx, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const isSleep = state === "sleeping";
    const isLaugh = state === "laughing";
    const isWave = state === "greeting";
    const isVictory = state === "victory";
    const isThink = state === "thinking";
    const isCurious = state === "curious";
    const isSurprised = state === "surprised";
    const isHappy = state === "happy";
    const isThumbs = state === "thumbsUp";
    const isScan = state === "scanning";

    // Idle hovering / breathing bounce
    if (rootRef.current) {
      const bobSpeed = isSleep ? 0.9 : isLaugh ? 11 : isVictory ? 5.2 : 2.1;
      const bobAmp = isSleep ? 0.03 : isLaugh ? 0.08 : isVictory ? 0.1 : 0.06;
      rootRef.current.position.y = Math.sin(t * bobSpeed) * bobAmp - 0.15;
      rootRef.current.rotation.y = Math.sin(t * 0.6) * 0.08;
    }

    // Cursor tracking + state head expressions
    if (headRef.current) {
      const px = ctx.pointer.x;
      const py = ctx.pointer.y;
      const targetYaw = isSleep ? 0 : isThink ? 0.24 : isScan ? Math.sin(t * 2.4) * 0.36 : px * 0.42;
      const targetPitch = isSleep ? 0.24 : isThink ? -0.14 : -py * 0.22;
      const targetRoll = isCurious
        ? 0.22
        : isLaugh
          ? Math.sin(t * 10) * 0.08
          : isHappy
            ? Math.sin(t * 3) * 0.06
            : isSleep
              ? 0.12
              : 0;

      headRef.current.rotation.y += (targetYaw - headRef.current.rotation.y) * 0.1;
      headRef.current.rotation.x += (targetPitch - headRef.current.rotation.x) * 0.1;
      headRef.current.rotation.z += (targetRoll - headRef.current.rotation.z) * 0.1;
    }

    // Natural eye blinking + state morphing
    blinkTimerRef.current -= dt;
    let blinkScale = 1;
    if (blinkTimerRef.current <= 0) {
      if (blinkTimerRef.current > -0.14) {
        blinkScale = 0.12;
      } else {
        blinkTimerRef.current = 2.6 + (Math.sin(t * 13.7) * 0.5 + 0.5) * 2.2;
      }
    }

    const eyeSX = isSurprised ? 1.25 : isHappy || isLaugh ? 1.2 : 1;
    const eyeSY = isSleep
      ? 0.16
      : isHappy || isLaugh
        ? 0.52
        : isSurprised
          ? 1.38
          : blinkScale;

    [leftEyeRef.current, rightEyeRef.current].forEach((eye, idx) => {
      if (!eye) return;
      eye.scale.set(
        THREE.MathUtils.lerp(eye.scale.x, eyeSX, 0.2),
        THREE.MathUtils.lerp(eye.scale.y, eyeSY, 0.28),
        1,
      );
      const eyeColor = isSurprised ? "#f8fafc" : isThink || isCurious ? "#a78bfa" : "#22d3ee";
      const mat = eye.material as THREE.MeshStandardMaterial;
      mat.emissive.lerp(new THREE.Color(eyeColor), 0.15);
      mat.emissiveIntensity = isSleep ? 0.45 : isScan ? 2.4 + Math.sin(t * 8 + idx) * 0.6 : 2.1;
    });

    // Arms articulation
    if (leftArmRef.current) {
      const targetZ = isVictory ? 2.3 : isWave ? 0.25 : isSleep ? -0.05 : 0.18 + Math.sin(t * 1.8) * 0.05;
      const targetX = isThink ? -0.75 : isLaugh ? Math.sin(t * 10) * 0.2 : 0;
      leftArmRef.current.rotation.z += (targetZ - leftArmRef.current.rotation.z) * 0.14;
      leftArmRef.current.rotation.x += (targetX - leftArmRef.current.rotation.x) * 0.14;
    }

    if (rightArmRef.current) {
      const targetZ = isWave
        ? -2.0 + Math.sin(t * 9.5) * 0.35
        : isVictory
          ? -2.3
          : isThumbs
            ? -1.25
            : isSleep
              ? 0.05
              : -0.18 - Math.sin(t * 1.8) * 0.05;
      const targetX = isThumbs ? -0.6 : isWave ? -0.25 : 0;
      rightArmRef.current.rotation.z += (targetZ - rightArmRef.current.rotation.z) * 0.16;
      rightArmRef.current.rotation.x += (targetX - rightArmRef.current.rotation.x) * 0.14;
    }

    // Glowing antenna orb pulse
    if (antennaOrbRef.current) {
      const mat = antennaOrbRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = isSleep ? 0.3 : 1.6 + Math.sin(t * 4.2) * 0.55;
    }

    // Chest reactor & base halo rotation
    if (coreRingRef.current) {
      coreRingRef.current.rotation.z = t * (isScan ? 3.2 : 0.9);
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.55;
    }
  });

  return (
    <group ref={rootRef} scale={0.92}>
      {/* Head assembly */}
      <group ref={headRef} position={[0, 0.72, 0]}>
        {/* Rounded glossy pearl-silver head shell */}
        <mesh scale={[1.18, 0.96, 1.02]}>
          <sphereGeometry args={[0.72, 40, 32]} />
          <meshPhysicalMaterial
            color="#f1f5f9"
            metalness={0.42}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Recessed dark obsidian digital visor */}
        <mesh position={[0, -0.02, 0.45]} scale={[0.96, 0.64, 0.42]}>
          <sphereGeometry args={[0.68, 36, 28]} />
          <meshPhysicalMaterial
            color="#050508"
            metalness={0.65}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Expressive glowing digital eyes */}
        <mesh ref={leftEyeRef} position={[-0.24, -0.01, 0.72]} scale={[1, 1, 0.45]}>
          <capsuleGeometry args={[0.075, 0.11, 8, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.1} roughness={0.1} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.24, -0.01, 0.72]} scale={[1, 1, 0.45]}>
          <capsuleGeometry args={[0.075, 0.11, 8, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.1} roughness={0.1} />
        </mesh>

        {/* Side ear pods with obsidian core & cyan rim */}
        {[-0.84, 0.84].map((x, idx) => (
          <group key={x} position={[x, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
              <meshPhysicalMaterial color="#e2e8f0" metalness={0.6} roughness={0.18} clearcoat={0.9} />
            </mesh>
            <mesh position={[0, idx === 0 ? 0.085 : -0.085, 0]}>
              <cylinderGeometry args={[0.145, 0.145, 0.04, 24]} />
              <meshStandardMaterial color="#0b0f19" metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[0, idx === 0 ? 0.092 : -0.092, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.15, 0.016, 12, 24]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
            </mesh>
          </group>
        ))}

        {/* Sleek top antenna + glowing violet tip orb */}
        <mesh position={[0.42, 0.68, -0.1]} rotation={[0, 0, -0.18]}>
          <cylinderGeometry args={[0.02, 0.028, 0.48, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh ref={antennaOrbRef} position={[0.465, 0.94, -0.1]}>
          <sphereGeometry args={[0.078, 20, 20]} />
          <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={1.8} roughness={0.12} />
        </mesh>
      </group>

      {/* Dark obsidian neck joint */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.22, 24]} />
        <meshStandardMaterial color="#101018" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Rounded glossy torso */}
      <mesh position={[0, -0.34, 0]} scale={[1.05, 0.92, 0.92]}>
        <sphereGeometry args={[0.56, 36, 28]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          metalness={0.44}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Glowing chest reactor core */}
      <group position={[0, -0.28, 0.51]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.05, 28]} />
          <meshStandardMaterial color="#050508" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh ref={coreRingRef} position={[0, 0, 0.03]}>
          <torusGeometry args={[0.11, 0.022, 12, 28]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.0} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Left articulated arm */}
      <group ref={leftArmRef} position={[-0.64, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 20, 20]} />
          <meshStandardMaterial color="#101018" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.06, -0.26, 0]} rotation={[0, 0, -0.18]}>
          <capsuleGeometry args={[0.115, 0.3, 12, 20]} />
          <meshPhysicalMaterial color="#f1f5f9" metalness={0.42} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh position={[-0.1, -0.22, 0.1]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Right articulated arm (waves on greeting!) */}
      <group ref={rightArmRef} position={[0.64, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 20, 20]} />
          <meshStandardMaterial color="#101018" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.06, -0.26, 0]} rotation={[0, 0, 0.18]}>
          <capsuleGeometry args={[0.115, 0.3, 12, 20]} />
          <meshPhysicalMaterial color="#f1f5f9" metalness={0.42} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh position={[0.1, -0.22, 0.1]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Rounded feet */}
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} position={[x, -0.84, 0.05]} scale={[1.05, 0.62, 1.3]}>
          <sphereGeometry args={[0.2, 20, 16]} />
          <meshPhysicalMaterial color="#cbd5e1" metalness={0.5} roughness={0.2} clearcoat={0.9} />
        </mesh>
      ))}

      {/* Subtle glowing holographic halo ring underneath */}
      <mesh ref={haloRef} position={[0, -1.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.014, 12, 48]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
          transparent
          opacity={0.62}
        />
      </mesh>
    </group>
  );
}

export function RobotCompanion() {
  const { motionEnabled } = usePreferences();
  const [robotState, setRobotState] = useState<RobotState>("greeting");
  const [bubble, setBubble] = useState<string | null>("Welcome");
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
  const cycleRef = useRef(0);
  const sleepTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  const showLabel = (label: string, ms = 2200) => {
    setBubble(label);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubble(null), ms);
  };

  useEffect(() => {
    // Section-aware reactions
    const ids = Object.keys(ROBOT_SECTION_STATE);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer =
      typeof IntersectionObserver !== "undefined" && els.length > 0
        ? new IntersectionObserver(
            (entries) => {
              const top = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
              if (top?.target.id && ROBOT_SECTION_STATE[top.target.id]) {
                const next = ROBOT_SECTION_STATE[top.target.id];
                setRobotState(next.state);
                showLabel(next.label, 1900);
              }
            },
            { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4] },
          )
        : null;
    els.forEach((el) => observer?.observe(el));

    // Sleep after extended inactivity (24s)
    const resetSleep = () => {
      setRobotState((curr) => (curr === "sleeping" ? "wakeUp" : curr));
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = window.setTimeout(() => {
        setRobotState("sleeping");
        setBubble("Zzz...");
      }, 24000);
    };
    resetSleep();
    window.addEventListener("pointermove", resetSleep, { passive: true });
    window.addEventListener("scroll", resetSleep, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", resetSleep);
      window.removeEventListener("scroll", resetSleep);
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleInteract = () => {
    const next = INTERACTION_CYCLE[cycleRef.current % INTERACTION_CYCLE.length];
    cycleRef.current += 1;
    setRobotState(next.state);
    showLabel(next.label, 2000);
  };

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {bubble && (
          <motion.span
            key={bubble}
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute -top-3 z-20 whitespace-nowrap rounded-full border border-[#22d3ee]/40 bg-[#0a1020]/90 px-2.5 py-0.5 font-tech text-[10px] font-medium text-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.28)] backdrop-blur-md"
          >
            {bubble}
          </motion.span>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleInteract}
        onMouseEnter={() => {
          setRobotState("happy");
          showLabel("Hey!", 1400);
        }}
        aria-label="Interactive AHV AI Robot Companion — click or tap for reaction"
        className="group relative h-28 w-28 cursor-pointer rounded-full border border-[#8b5cf6]/35 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.22),rgba(10,16,32,0.55)_65%,transparent_100%)] p-1 shadow-[0_0_28px_rgba(139,92,246,0.24)] backdrop-blur-md transition-transform duration-300 [-webkit-tap-highlight-color:transparent] hover:scale-105 hover:border-[#22d3ee]/60 sm:h-36 sm:w-36"
      >
        {/* Subtle rotating scanning ring */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#22d3ee]/35 ${
            motionEnabled ? "animate-[spin_18s_linear_infinite]" : ""
          }`}
        />

        {webglOk && motionEnabled ? (
          <CanvasErrorBoundary fallback={null}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.12, 3.35], fov: 40 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              className="pointer-events-none h-full w-full rounded-full"
            >
              <ambientLight intensity={0.75} color="#cbd5e1" />
              <directionalLight position={[-3, 4, 4]} intensity={2.1} color="#ffffff" />
              <directionalLight position={[3, 1, 2]} intensity={1.3} color="#8b5cf6" />
              <directionalLight position={[0, -2, 3]} intensity={1.1} color="#22d3ee" />
              <Environment resolution={128} frames={1}>
                <Lightformer form="rect" intensity={3} position={[-3, 3, 4]} scale={[4, 2, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={2} position={[3, 0, 2]} scale={[3, 3, 1]} color="#8b5cf6" />
                <Lightformer form="rect" intensity={2} position={[0, -3, 2]} scale={[5, 1, 1]} color="#22d3ee" />
              </Environment>
              <RobotMesh state={robotState} />
            </Canvas>
          </CanvasErrorBoundary>
        ) : (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full p-2" aria-hidden="true">
            <line x1="42" y1="16" x2="45" y2="8" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="46" cy="7" r="3" fill="#8b5cf6" />
            <rect x="13" y="15" width="38" height="28" rx="14" fill="#f1f5f9" />
            <rect x="19" y="21" width="26" height="16" rx="7" fill="#050508" />
            <rect x="25" y="26" width="4.5" height="6.5" rx="2.2" fill="#22d3ee" />
            <rect x="34.5" y="26" width="4.5" height="6.5" rx="2.2" fill="#22d3ee" />
            <rect x="20" y="45" width="24" height="14" rx="7" fill="#cbd5e1" />
            <circle cx="32" cy="52" r="3.5" fill="#050508" stroke="#22d3ee" strokeWidth="1.5" />
          </svg>
        )}
      </button>
    </div>
  );
}
