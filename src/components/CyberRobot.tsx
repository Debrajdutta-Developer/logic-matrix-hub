import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import type * as THREE from "three";

function Robot({ targetX, targetY, talking }: { targetX: number; targetY: number; talking: boolean }) {
  const head = useRef<THREE.Group>(null!);
  const eyeL = useRef<THREE.Mesh>(null!);
  const eyeR = useRef<THREE.Mesh>(null!);
  const mouth = useRef<THREE.Mesh>(null!);
  const antenna = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (head.current) {
      head.current.rotation.y += (targetX * 0.6 - head.current.rotation.y) * 0.08;
      head.current.rotation.x += (-targetY * 0.4 - head.current.rotation.x) * 0.08;
    }
    const t = state.clock.elapsedTime;
    if (mouth.current) {
      const s = talking ? 0.4 + Math.abs(Math.sin(t * 14)) * 0.8 : 0.35;
      mouth.current.scale.set(1, s, 1);
    }
    if (eyeL.current && eyeR.current) {
      const blink = Math.sin(t * 0.7) > 0.97 ? 0.05 : 1;
      eyeL.current.scale.y = blink;
      eyeR.current.scale.y = blink;
    }
    if (antenna.current) {
      antenna.current.rotation.z = Math.sin(t * 2) * 0.15;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      {/* body */}
      <mesh position={[0, -1.3, 0]} castShadow>
        <cylinderGeometry args={[0.85, 1, 1.4, 24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} emissive="#22d3ee" emissiveIntensity={0.05} />
      </mesh>
      {/* chest core */}
      <mesh position={[0, -1.1, 0.86]}>
        <torusGeometry args={[0.18, 0.04, 16, 32]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, -1.1, 0.87]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={3} />
      </mesh>
      {/* neck */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.3, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* head */}
      <group ref={head} position={[0, 0.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.4, 1.1, 1.2]} />
          <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* visor */}
        <mesh position={[0, 0.05, 0.61]}>
          <boxGeometry args={[1.15, 0.55, 0.05]} />
          <meshStandardMaterial color="#06141a" metalness={1} roughness={0.05} emissive="#22d3ee" emissiveIntensity={0.4} />
        </mesh>
        {/* eyes */}
        <mesh ref={eyeL} position={[-0.28, 0.08, 0.64]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={4} />
        </mesh>
        <mesh ref={eyeR} position={[0.28, 0.08, 0.64]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={4} />
        </mesh>
        {/* mouth */}
        <mesh ref={mouth} position={[0, -0.35, 0.62]}>
          <boxGeometry args={[0.55, 0.08, 0.04]} />
          <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={3} />
        </mesh>
        {/* antenna */}
        <mesh ref={antenna} position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.5, 8]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={3} />
        </mesh>
        {/* ear pods */}
        <mesh position={[-0.75, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0.75, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} />
        </mesh>
      </group>
    </Float>
  );
}

const QUIPS = [
  "// GHOST_NET online. State your query, operator.",
  "// Identity verified. Trust boundary: stable.",
  "// Scanning lattice keys… post-quantum integrity nominal.",
  "// Telemetry stream clean. No drift detected.",
  "// Behavioral baseline locked. Anomaly score: 0.00",
  "// Did you know? I never blink. Almost never.",
];

export default function CyberRobot() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [msg, setMsg] = useState(QUIPS[0]);
  const [talking, setTalking] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: ((e.clientY - r.top) / r.height) * 2 - 1,
    });
  };

  const poke = () => {
    const next = QUIPS[Math.floor(Math.random() * QUIPS.length)];
    setMsg(next);
    setTalking(true);
    window.setTimeout(() => setTalking(false), 1600);
  };

  return (
    <div className="cyber-panel rounded-md overflow-hidden">
      <div className="grid md:grid-cols-[1.2fr_1fr]">
        <div
          className="relative h-[360px] md:h-[420px] bg-black/40 cursor-crosshair"
          onMouseMove={onMove}
          onClick={poke}
        >
          <Canvas camera={{ position: [0, 0.4, 4.5], fov: 42 }} dpr={[1, 2]}>
            <ambientLight intensity={0.4} />
            <pointLight position={[3, 3, 4]} intensity={2} color="#22d3ee" />
            <pointLight position={[-3, -2, 2]} intensity={1.2} color="#e879f9" />
            <pointLight position={[0, 4, -2]} intensity={0.8} color="#4ade80" />
            <Suspense fallback={null}>
              <Robot targetX={pointer.x} targetY={pointer.y} talking={talking} />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
          </Canvas>
          <div className="absolute top-3 left-3 font-mono text-[10px] tracking-widest text-cyber-green">
            ● GHOST_BOT.v1 :: ONLINE
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest text-muted-foreground">
            [ click to talk ]
          </div>
        </div>
        <div className="p-6 flex flex-col justify-center gap-4">
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green">
            // INTERACTIVE_AGENT
          </div>
          <h3 className="font-display text-2xl font-semibold">
            Meet <span className="text-cyber-cyan text-glow">GHOST_BOT</span>
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Move your cursor — its head tracks you. Click anywhere on the deck to ping
            it and get a fresh telemetry quip.
          </p>
          <div className="cyber-border rounded-sm p-3 font-mono text-xs text-cyber-cyan min-h-[64px]">
            {msg}
          </div>
          <button
            onClick={poke}
            className="self-start inline-flex items-center gap-2 px-4 py-2 bg-cyber-cyan/10 cyber-border font-mono text-xs tracking-wider text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
          >
            ▸ PING_AGENT
          </button>
        </div>
      </div>
    </div>
  );
}