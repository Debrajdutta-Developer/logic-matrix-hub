import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import type * as THREE from "three";

function DotMatrixEye({ position, cols = 7, rows = 4, spacing = 0.028, on = true }: {
  position: [number, number, number]; cols?: number; rows?: number; spacing?: number; on?: boolean;
}) {
  const dots = useMemo(() => {
    const arr: [number, number][] = [];
    for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) {
      const cx = (x - (cols - 1) / 2) * spacing;
      const cy = (y - (rows - 1) / 2) * spacing;
      const nx = cx / ((cols - 1) * spacing * 0.5);
      const ny = cy / ((rows - 1) * spacing * 0.5);
      if (nx * nx + ny * ny <= 1.05) arr.push([cx, cy]);
    }
    return arr;
  }, [cols, rows, spacing]);
  return (
    <group position={position}>
      {dots.map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <sphereGeometry args={[0.009, 10, 10]} />
          <meshStandardMaterial
            color={on ? "#ffffff" : "#111111"}
            emissive={on ? "#ffffff" : "#000000"}
            emissiveIntensity={on ? 6 : 0}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function Robot({ targetX, targetY, talking }: { targetX: number; targetY: number; talking: boolean }) {
  const head = useRef<THREE.Group>(null!);
  const armL = useRef<THREE.Group>(null!);
  const armR = useRef<THREE.Group>(null!);
  const [eyesOn, setEyesOn] = useState(true);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (head.current) {
      head.current.rotation.y += (targetX * 0.55 - head.current.rotation.y) * 0.08;
      head.current.rotation.x += (-targetY * 0.35 - head.current.rotation.x) * 0.08;
    }
    if (armL.current) armL.current.rotation.z = Math.sin(t * 0.9) * 0.05;
    if (armR.current) armR.current.rotation.z = Math.sin(t * 0.9 + 1) * 0.05;
    const blink = Math.sin(t * 0.6) > 0.985 || (talking && Math.sin(t * 12) > 0.7);
    setEyesOn(!blink);
  });

  const glossy = { color: "#0a0a0a", metalness: 0.95, roughness: 0.18 } as const;
  const carbon = { color: "#111111", metalness: 0.6, roughness: 0.45 } as const;

  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.25}>
      <group position={[0, -0.9, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.5, 1.6, 0.9]} />
          <meshStandardMaterial {...carbon} />
        </mesh>
        <mesh position={[0, 0.05, 0.46]}>
          <boxGeometry args={[1.25, 1.3, 0.05]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 0.28, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>

      <group ref={armL} position={[-0.9, -0.3, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
        <mesh position={[-0.55, 0, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.24, 0.7, 12, 20]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
      </group>
      <group ref={armR} position={[0.9, -0.3, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
        <mesh position={[0.55, 0, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.24, 0.7, 12, 20]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
      </group>

      <group ref={head} position={[0, 0.55, 0]}>
        <mesh castShadow scale={[1, 1.15, 1]}>
          <sphereGeometry args={[0.55, 48, 48]} />
          <meshStandardMaterial {...glossy} />
        </mesh>
        <mesh position={[0, 0.02, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
          <sphereGeometry args={[0.34, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
          <meshStandardMaterial color="#050505" metalness={1} roughness={0.05} />
        </mesh>
        <DotMatrixEye position={[-0.15, 0.04, 0.55]} on={eyesOn} />
        <DotMatrixEye position={[0.15, 0.04, 0.55]} on={eyesOn} />
        <mesh position={[0, -0.42, 0]}>
          <torusGeometry args={[0.3, 0.008, 8, 32]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.3} />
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
  "// I see you. Head tracking engaged.",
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
    setMsg(QUIPS[Math.floor(Math.random() * QUIPS.length)]);
    setTalking(true);
    window.setTimeout(() => setTalking(false), 1800);
  };

  return (
    <div className="cyber-panel rounded-md overflow-hidden">
      <div className="grid md:grid-cols-[1.2fr_1fr]">
        <div
          className="relative h-[420px] md:h-[520px] cursor-crosshair"
          onMouseMove={onMove}
          onClick={poke}
          style={{ background: "radial-gradient(ellipse at center, #0b1220 0%, #05070d 70%)" }}
        >
          <Canvas shadows camera={{ position: [0, 0.2, 3.4], fov: 38 }} dpr={[1, 2]}>
            <ambientLight intensity={0.35} />
            <directionalLight position={[3, 4, 5]} intensity={1.6} castShadow />
            <pointLight position={[-3, 2, 3]} intensity={1.2} color="#22d3ee" />
            <pointLight position={[3, -1, 2]} intensity={0.6} color="#e879f9" />
            <Suspense fallback={null}>
              <Robot targetX={pointer.x} targetY={pointer.y} talking={talking} />
              <Environment preset="city" />
              <ContactShadows position={[0, -2.05, 0]} opacity={0.55} blur={2.6} scale={6} />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.6} maxPolarAngle={Math.PI / 2.05} />
          </Canvas>
          <div className="absolute top-3 left-3 font-mono text-[10px] tracking-widest text-cyber-green">
            ● GHOST_BOT.v2 :: ONLINE
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest text-muted-foreground">
            [ move mouse · click to talk ]
          </div>
        </div>
        <div className="p-6 flex flex-col justify-center gap-4">
          <div className="font-mono text-[10px] tracking-[0.3em] text-cyber-green">// INTERACTIVE_AGENT</div>
          <h3 className="font-display text-2xl font-semibold">
            Meet <span className="text-cyber-cyan text-glow">GHOST_BOT</span>
          </h3>
          <p className="text-sm text-foreground/80 leading-relaxed">
            A glossy black humanoid with dot-matrix LED eyes. Head tracks your cursor in real
            time — click the deck to ping it for a fresh telemetry line.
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