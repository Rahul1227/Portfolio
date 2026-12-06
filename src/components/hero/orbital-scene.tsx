"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Group } from "three";

function OrbitSculpture({ active }: { active: boolean }) {
  const sculpture = useRef<Group>(null);
  const { invalidate } = useThree();

  useEffect(() => { invalidate(); }, [active, invalidate]);

  useFrame((_, delta) => {
    if (!active || !sculpture.current) return;
    sculpture.current.rotation.y += Math.min(delta, 0.04) * 0.065;
    sculpture.current.rotation.z += Math.min(delta, 0.04) * 0.025;
  });

  return <group ref={sculpture} rotation={[0.2, -0.2, -0.28]}>
    <mesh rotation={[1.08, 0.2, 0]}>
      <torusGeometry args={[2.15, 0.06, 10, 96]} />
      <meshStandardMaterial color="#c5d3bc" metalness={0.78} roughness={0.26} />
    </mesh>
    <mesh rotation={[-0.62, 1.02, 0.4]}>
      <torusGeometry args={[2.12, 0.025, 8, 96]} />
      <meshStandardMaterial color="#c4f46a" emissive="#567d19" emissiveIntensity={0.25} metalness={0.5} roughness={0.32} />
    </mesh>
    <mesh rotation={[0.22, -0.34, 0.1]}>
      <torusGeometry args={[2.3, 0.009, 6, 96]} />
      <meshBasicMaterial color="#6d7c65" transparent opacity={0.55} />
    </mesh>
    <mesh position={[-1.96, 0.92, 0.3]} rotation={[0.5, 0.4, 0.2]}>
      <icosahedronGeometry args={[0.22, 0]} />
      <meshStandardMaterial color="#d6e2cb" metalness={0.6} roughness={0.25} />
    </mesh>
    <mesh position={[1.7, -1.25, 0.45]}>
      <sphereGeometry args={[0.12, 16, 12]} />
      <meshStandardMaterial color="#c4f46a" metalness={0.35} roughness={0.2} />
    </mesh>
  </group>;
}

export default function OrbitalScene({ active }: { active: boolean }) {
  return <Canvas
    camera={{ position: [0, 0, 7], fov: 43, near: 0.1, far: 20 }}
    dpr={[1, 1.25]}
    frameloop={active ? "always" : "never"}
    gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
    fallback={null}
    style={{ pointerEvents: "none" }}
  >
    <ambientLight intensity={1.1} />
    <directionalLight position={[-3, 4, 4]} color="#f3ffe4" intensity={3.5} />
    <directionalLight position={[3, -2, 2]} color="#c4f46a" intensity={2.5} />
    <OrbitSculpture active={active} />
  </Canvas>;
}
