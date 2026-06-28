import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Icosahedron, Torus, Sphere } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

function CyberCore() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.15;
      group.current.rotation.x += delta * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.4;
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      inner.current.scale.set(s, s, s);
    }
  });
  return (
    <group ref={group}>
      <Icosahedron args={[2.2, 1]}>
        <meshStandardMaterial
          color="#22d3ee"
          wireframe
          emissive="#22d3ee"
          emissiveIntensity={0.8}
        />
      </Icosahedron>
      <Sphere ref={inner} args={[1.3, 32, 32]}>
        <meshStandardMaterial
          color="#0a1929"
          emissive="#22d3ee"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.9}
        />
      </Sphere>
      <Torus args={[3, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#4ade80" />
      </Torus>
      <Torus args={[3.4, 0.015, 16, 100]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <meshBasicMaterial color="#22d3ee" />
      </Torus>
      <Torus args={[3.8, 0.01, 16, 100]} rotation={[Math.PI / 6, -Math.PI / 3, 0]}>
        <meshBasicMaterial color="#e879f9" />
      </Torus>
    </group>
  );
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 800;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 8 + Math.random() * 12;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#22d3ee" sizeAttenuation transparent opacity={0.7} />
    </points>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#22d3ee" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#4ade80" />
        <CyberCore />
        <ParticleField />
        <Stars radius={50} depth={50} count={2000} factor={4} fade speed={1} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}