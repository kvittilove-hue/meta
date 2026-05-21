import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html, Float } from "@react-three/drei";
import * as THREE from "three";
import { Starfield } from "./Starfield";

type Marker = { position: [number, number, number]; label: string };

function Planet({
  url,
  scale = 1,
  autoRotate = true,
  markers = [],
}: {
  url: string;
  scale?: number;
  autoRotate?: boolean;
  markers?: Marker[];
}) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useFrame((_, delta) => {
    if (ref.current && autoRotate) ref.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={ref} scale={scale}>
      <primitive object={scene} />
      {markers.map((m, i) => (
        <Html
          key={i}
          position={m.position}
          center
          distanceFactor={8}
          occlude={[ref as React.RefObject<THREE.Object3D>]}
        >
          <button
            onPointerEnter={() => setHovered(i)}
            onPointerLeave={() => setHovered(null)}
            className={`group relative whitespace-nowrap rounded-full border border-white/30 bg-background/40 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground transition-all duration-500 ${
              hovered === i ? "scale-150 border-[oklch(0.78_0.2_245)] shadow-[0_0_30px_oklch(0.78_0.2_245/0.8)]" : "scale-100"
            }`}
          >
            <span className="absolute -inset-1 rounded-full bg-[oklch(0.78_0.2_245)] opacity-30 blur-md animate-pulse-glow" />
            <span className="relative">{m.label}</span>
          </button>
        </Html>
      ))}
    </group>
  );
}

function CameraParallax() {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(() => {
    camera.position.x += (target.current.x - camera.position.x) * 0.03;
    camera.position.y += (-target.current.y - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function OrbitalRing({ radius = 3.5, color = "#88b6ff" }: { radius?: number; color?: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.05;
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.3, 0, 0]}>
      <ringGeometry args={[radius, radius + 0.015, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
}

function FloatingDebris() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.03;
  });
  return (
    <group ref={group}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r = 4 + Math.random() * 1.5;
        return (
          <Float key={i} speed={1 + Math.random()} rotationIntensity={2} floatIntensity={1}>
            <mesh position={[Math.cos(a) * r, (Math.random() - 0.5) * 1.5, Math.sin(a) * r]}>
              <icosahedronGeometry args={[0.08 + Math.random() * 0.1, 0]} />
              <meshStandardMaterial color="#9bbfff" emissive="#3060ff" emissiveIntensity={0.4} roughness={0.4} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export function PlanetScene({
  modelUrl,
  variant = "primary",
  markers = [],
  scale = 1.2,
}: {
  modelUrl: string;
  variant?: "primary" | "secondary";
  markers?: Marker[];
  scale?: number;
}) {
  const isPrimary = variant === "primary";
  return (
    <Canvas
      camera={{ position: [0, 0, isPrimary ? 6 : 8], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#05070f", 10, 30]} />

      <ambientLight intensity={isPrimary ? 0.25 : 0.15} />
      <directionalLight position={[5, 3, 5]} intensity={isPrimary ? 1.2 : 0.8} color="#ffffff" />
      <directionalLight position={[-6, -2, -3]} intensity={isPrimary ? 1.5 : 1.0} color="#4a8bff" />
      <pointLight position={[0, 0, 6]} intensity={0.3} color="#7ab0ff" />

      <Suspense fallback={null}>
        <Starfield count={isPrimary ? 1800 : 1200} />
        <Planet url={modelUrl} scale={scale} markers={markers} />
        {isPrimary ? (
          <>
            <OrbitalRing radius={3.2} color="#a8c8ff" />
            <OrbitalRing radius={4.0} color="#5a8dff" />
          </>
        ) : (
          <>
            <OrbitalRing radius={2.8} color="#6080c0" />
            <FloatingDebris />
          </>
        )}
      </Suspense>

      <CameraParallax />
      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.7}
        zoomSpeed={0.8}
        panSpeed={0.6}
        minDistance={1.5}
        maxDistance={40}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minAzimuthAngle={-Infinity}
        maxAzimuthAngle={Infinity}
        touches={{ ONE: 0, TWO: 2 }}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/planet1.glb");
useGLTF.preload("/models/planet2.glb");
