"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, QuadraticBezierLine, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { BrainCircuit, Cloud, Code2, Radar } from "lucide-react";

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

const GLOBAL_HUBS = [
  { name: "Lahore HQ", lat: 31.52, lng: 74.35 },
  { name: "Dubai UAE", lat: 25.2, lng: 55.27 },
  { name: "Riyadh KSA", lat: 24.71, lng: 46.67 },
  { name: "Frankfurt EU", lat: 50.11, lng: 8.68 },
  { name: "London UK", lat: 51.5, lng: -0.12 },
  { name: "Singapore", lat: 1.35, lng: 103.81 },
  { name: "New York", lat: 40.71, lng: -74.0 },
];

function DigitalGlobeAndNetwork({ hovered }: { hovered: boolean }) {
  const rootGroup = useRef<THREE.Group>(null);
  const globeGroup = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const scanRingRef = useRef<THREE.Mesh>(null);

  // Fibonacci sphere dot-matrix points representing digital globe landmass/grid
  const { positions, colors } = useMemo(() => {
    const count = 1600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorPrimary = new THREE.Color("#1DBF9F");
    const colorAccent = new THREE.Color("#35D6B2");
    const colorWhite = new THREE.Color("#CCFBF1");

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = 1.62;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      pos[i * 3] = x * radius;
      pos[i * 3 + 1] = y * radius;
      pos[i * 3 + 2] = z * radius;

      // Pseudo-continental density clusters for visual richness
      const wave =
        Math.sin(x * 4.2 + 0.8) * Math.cos(y * 3.7 - 0.4) + Math.sin(z * 5.1) * 0.5;
      const c = wave > 0.35 ? colorWhite : wave > -0.1 ? colorAccent : colorPrimary;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  // Hub vectors and neural arc pairs
  const hubData = useMemo(() => {
    const radius = 1.64;
    const pts = GLOBAL_HUBS.map((h) => ({
      ...h,
      vec: latLngToVec3(h.lat, h.lng, radius),
    }));

    const arcs: { start: THREE.Vector3; mid: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const pairs = [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
      [0, 5],
      [4, 6],
      [2, 5],
      [0, 3],
    ];

    for (const [a, b] of pairs) {
      const start = pts[a].vec;
      const end = pts[b].vec;
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius + start.distanceTo(end) * 0.34);
      arcs.push({ start, mid, end });
    }

    return { pts, arcs };
  }, []);

  useFrame((state, delta) => {
    if (globeGroup.current) {
      globeGroup.current.rotation.y += delta * (hovered ? 0.28 : 0.18);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.16;
    }
    if (scanRingRef.current) {
      scanRingRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 1.35;
      const scale = Math.sqrt(
        Math.max(0.15, 1.65 * 1.65 - scanRingRef.current.position.y ** 2)
      );
      scanRingRef.current.scale.set(scale / 1.65, scale / 1.65, 1);
    }
    if (rootGroup.current) {
      // Smooth mouse-based parallax
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.28;
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        targetX,
        0.06
      );
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        targetY,
        0.06
      );
    }
  });

  return (
    <group ref={rootGroup} position={[0, 0.18, 0]}>
      {/* Rotating Globe + Neural Network Arcs */}
      <group ref={globeGroup}>
        {/* Inner Deep Core Sphere */}
        <mesh>
          <sphereGeometry args={[1.56, 48, 48]} />
          <meshStandardMaterial
            color="#061920"
            emissive="#0E3A45"
            emissiveIntensity={hovered ? 0.65 : 0.42}
            roughness={0.35}
            metalness={0.65}
            transparent
            opacity={0.94}
          />
        </mesh>

        {/* Subtle Geodesic Neural Mesh */}
        <mesh>
          <icosahedronGeometry args={[1.59, 3]} />
          <meshBasicMaterial
            color="#1DBF9F"
            wireframe
            transparent
            opacity={hovered ? 0.16 : 0.1}
          />
        </mesh>

        {/* Dot-Matrix Digital Globe */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={positions.length / 3}
              array={positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={colors.length / 3}
              array={colors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            vertexColors
            transparent
            opacity={0.92}
            sizeAttenuation
          />
        </points>

        {/* Connected Digital Hub Nodes */}
        {hubData.pts.map((hub) => (
          <group key={hub.name} position={hub.vec}>
            <mesh>
              <sphereGeometry args={[0.042, 16, 16]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshBasicMaterial color="#35D6B2" transparent opacity={0.4} />
            </mesh>
          </group>
        ))}

        {/* AI Neural Network Arcs */}
        {hubData.arcs.map((arc, idx) => (
          <QuadraticBezierLine
            key={idx}
            start={arc.start}
            mid={arc.mid}
            end={arc.end}
            color={idx % 2 === 0 ? "#35D6B2" : "#1DBF9F"}
            lineWidth={1.6}
            transparent
            opacity={0.78}
          />
        ))}
      </group>

      {/* Subtle Horizontal Holographic Scan Ring */}
      <mesh ref={scanRingRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.008, 12, 96]} />
        <meshBasicMaterial color="#35D6B2" transparent opacity={0.42} />
      </mesh>

      {/* Glowing Teal Orbital Ring 1 */}
      <group rotation={[1.15, 0.28, -0.35]}>
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.28, 0.014, 16, 128]} />
          <meshBasicMaterial color="#35D6B2" transparent opacity={0.75} />
          {/* Orbiting Telemetry Node */}
          <mesh position={[2.28, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </mesh>
      </group>

      {/* Glowing Teal Orbital Ring 2 */}
      <group rotation={[1.38, -0.32, 0.42]}>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.56, 0.01, 16, 128]} />
          <meshBasicMaterial color="#1DBF9F" transparent opacity={0.45} />
          <mesh position={[-2.56, 0, 0]}>
            <octahedronGeometry args={[0.065, 0]} />
            <meshBasicMaterial color="#35D6B2" />
          </mesh>
        </mesh>
      </group>

      {/* Foreground 3D AI Microchip Visualization + Holographic Base Podium */}
      <group position={[0, -1.92, 0.85]} rotation={[-0.38, 0, 0]}>
        {/* Silicon Package */}
        <mesh>
          <boxGeometry args={[0.92, 0.12, 0.92]} />
          <meshStandardMaterial
            color="#08242E"
            emissive="#0E3A45"
            emissiveIntensity={0.6}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        {/* Inner Glowing AI Core */}
        <mesh position={[0, 0.068, 0]}>
          <boxGeometry args={[0.62, 0.02, 0.62]} />
          <meshStandardMaterial
            color="#1DBF9F"
            emissive="#35D6B2"
            emissiveIntensity={0.85}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>
        {/* Metallic Pins along Chip Edges */}
        {[-0.3, -0.15, 0, 0.15, 0.3].map((offset, i) => (
          <React.Fragment key={i}>
            <mesh position={[offset, -0.01, 0.52]}>
              <boxGeometry args={[0.05, 0.03, 0.14]} />
              <meshStandardMaterial color="#35D6B2" emissive="#1DBF9F" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[offset, -0.01, -0.52]}>
              <boxGeometry args={[0.05, 0.03, 0.14]} />
              <meshStandardMaterial color="#35D6B2" emissive="#1DBF9F" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[0.52, -0.01, offset]}>
              <boxGeometry args={[0.14, 0.03, 0.05]} />
              <meshStandardMaterial color="#35D6B2" emissive="#1DBF9F" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[-0.52, -0.01, offset]}>
              <boxGeometry args={[0.14, 0.03, 0.05]} />
              <meshStandardMaterial color="#35D6B2" emissive="#1DBF9F" emissiveIntensity={0.6} />
            </mesh>
          </React.Fragment>
        ))}
        {/* AI Label Hologram on Chip */}
        <Html position={[0, 0.1, 0]} center distanceFactor={6} style={{ pointerEvents: "none" }}>
          <div className="select-none rounded-md border border-brand-accent/60 bg-[#071B22]/90 px-2.5 py-0.5 font-display text-xs font-extrabold tracking-widest text-brand-accent shadow-glow">
            AI CORE
          </div>
        </Html>
      </group>

      {/* Holographic Base Podium Rings */}
      <group position={[0, -2.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.95, 0.016, 12, 120]} />
          <meshBasicMaterial color="#1DBF9F" transparent opacity={0.55} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.45, 0.008, 12, 120]} />
          <meshBasicMaterial color="#35D6B2" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Floating 3D Glassmorphic Technology & Cloud Nodes */}
      <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.55}>
        <Html position={[-2.35, 1.25, 0.2]} center distanceFactor={7} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-2 rounded-xl border border-brand-teal/40 bg-[#08242E]/85 px-3 py-2 text-xs font-semibold text-white shadow-glow backdrop-blur-md">
            <Cloud className="h-4 w-4 text-brand-accent" />
            <span>Cloud & DevOps</span>
          </div>
        </Html>
      </Float>

      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.65}>
        <Html position={[2.35, 1.15, 0.25]} center distanceFactor={7} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-2 rounded-xl border border-brand-teal/40 bg-[#08242E]/85 px-3 py-2 text-xs font-semibold text-white shadow-glow backdrop-blur-md">
            <Code2 className="h-4 w-4 text-brand-accent" />
            <span>.NET · Next.js</span>
          </div>
        </Html>
      </Float>

      <Float speed={2.0} rotationIntensity={0.18} floatIntensity={0.5}>
        <Html position={[-2.25, -0.85, 0.4]} center distanceFactor={7} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-2 rounded-xl border border-brand-teal/40 bg-[#08242E]/85 px-3 py-2 text-xs font-semibold text-white shadow-glow backdrop-blur-md">
            <BrainCircuit className="h-4 w-4 text-brand-accent" />
            <span>Applied AI</span>
          </div>
        </Html>
      </Float>

      <Float speed={2.4} rotationIntensity={0.22} floatIntensity={0.6}>
        <Html position={[2.25, -0.9, 0.4]} center distanceFactor={7} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-2 rounded-xl border border-brand-teal/40 bg-[#08242E]/85 px-3 py-2 text-xs font-semibold text-white shadow-glow backdrop-blur-md">
            <Radar className="h-4 w-4 text-brand-accent" />
            <span>Nexus GPS ERP</span>
          </div>
        </Html>
      </Float>

      {/* Ambient Floating Digital Particles */}
      <Sparkles
        count={90}
        scale={[6.5, 5.2, 4.5]}
        size={2.2}
        speed={0.35}
        opacity={0.75}
        color="#35D6B2"
      />
    </group>
  );
}

export default function HeroGlobeScene() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[520px] lg:h-[580px]"
      aria-label="Interactive 3D Digital Globe, AI Neural Network, and Telemetry Visualization"
      role="img"
    >
      {/* Radial ambient halo behind WebGL canvas */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-6 rounded-full bg-brand-teal/15 blur-3xl transition-opacity duration-500 ${
          hovered ? "opacity-95" : "opacity-65"
        }`}
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.25, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 4]} intensity={1.6} color="#35D6B2" />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#1DBF9F" />
        <DigitalGlobeAndNetwork hovered={hovered} />
      </Canvas>
    </div>
  );
}
