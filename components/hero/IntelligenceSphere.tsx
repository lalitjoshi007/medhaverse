"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Lean neural core — fewer meshes/particles for lag-free 60fps. */
function NeuralCore({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  const particles = useMemo(() => {
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.7 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.1 + mouse.current.x * 0.25;
      group.current.rotation.x = mouse.current.y * 0.15;
    }
    if (core.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.028;
      core.current.scale.setScalar(s);
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.28;
    if (ringB.current) ringB.current.rotation.x = t * 0.2;
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshStandardMaterial
          color="#0c0e18"
          emissive="#7C8CFF"
          emissiveIntensity={0.4}
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.012, 12, 64]} />
        <meshBasicMaterial color="#C4A574" transparent opacity={0.5} />
      </mesh>

      <mesh ref={ringB} rotation={[0.4, Math.PI / 3, 0.6]}>
        <torusGeometry args={[2.25, 0.008, 12, 64]} />
        <meshBasicMaterial color="#7C8CFF" transparent opacity={0.35} />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#9AA8FF"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <pointLight color="#7C8CFF" intensity={1.5} distance={10} />
    </group>
  );
}

export default function IntelligenceSphere({ active = true }: { active?: boolean }) {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 z-0"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouse.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
    >
      {active ? (
        <Canvas
          dpr={[1, 1.15]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          frameloop="always"
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
          style={{ background: "transparent" }}
          performance={{ min: 0.4 }}
        >
          <ambientLight intensity={0.3} />
          <NeuralCore mouse={mouse} />
        </Canvas>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[min(70vw,380px)] aspect-square">
            <div className="absolute inset-0 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute inset-[18%] rounded-full border border-premium-gold/30" />
            <div className="absolute inset-[8%] rounded-full border border-primary/25" />
            <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-primary/40 to-premium-gold/15 blur-md" />
          </div>
        </div>
      )}
    </div>
  );
}
