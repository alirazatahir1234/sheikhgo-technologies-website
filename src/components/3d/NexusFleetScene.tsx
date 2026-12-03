"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Navigation, Radio } from "lucide-react";

function TelemetryFleetStage() {
  const truckRef = useRef<THREE.Group>(null);
  const satRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  const routeCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.6, 0.04, 1.1),
        new THREE.Vector3(-1.3, 0.04, -0.7),
        new THREE.Vector3(0.0, 0.04, 0.55),
        new THREE.Vector3(1.4, 0.04, -0.65),
        new THREE.Vector3(2.6, 0.04, 0.9),
        new THREE.Vector3(1.1, 0.04, 1.55),
        new THREE.Vector3(-1.1, 0.04, 1.45),
      ],
      true
    );
  }, []);

  const routePoints = useMemo(() => routeCurve.getPoints(140), [routeCurve]);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.065) % 1;
    const pos = routeCurve.getPointAt(t);
    const tangent = routeCurve.getTangentAt(t);

    if (truckRef.current) {
      truckRef.current.position.copy(pos);
      const lookTarget = pos.clone().add(tangent);
      truckRef.current.lookAt(lookTarget);
    }

    if (pulseRingRef.current) {
      pulseRingRef.current.position.set(pos.x, 0.03, pos.z);
      const s = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.25;
      pulseRingRef.current.scale.set(s, s, 1);
    }

    if (satRef.current) {
      satRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.85;
      satRef.current.rotation.y = state.clock.elapsedTime * 0.35;
    }

    if (beamRef.current && truckRef.current && satRef.current) {
      beamRef.current.position.set(
        (pos.x + satRef.current.position.x) * 0.5,
        1.15,
        pos.z * 0.5
      );
    }
  });

  return (
    <group rotation={[0.12, -0.35, 0]} position={[0, -0.35, 0]}>
      {/* Holographic Map Grid Platform */}
      <gridHelper args={[6.8, 22, "#1DBF9F", "#0E3A45"]} position={[0, 0, 0]} />

      {/* Outer Geofence Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[2.85, 2.9, 96]} />
        <meshBasicMaterial color="#35D6B2" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* Glowing Animated GPS Route Spline */}
      <Line points={routePoints} color="#35D6B2" lineWidth={2.6} transparent opacity={0.9} />

      {/* Waypoint Pins */}
      {[
        [-1.3, -0.7, "Hub A · Dubai"],
        [1.4, -0.65, "Hub B · Riyadh"],
        [1.1, 1.55, "Hub C · Lahore"],
      ].map(([x, z, label], idx) => (
        <group key={idx} position={[x as number, 0.05, z as number]}>
          <mesh>
            <cylinderGeometry args={[0.04, 0.04, 0.28, 12]} />
            <meshBasicMaterial color="#1DBF9F" />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <Html position={[0, 0.42, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-md border border-brand-teal/40 bg-[#071B22]/90 px-2 py-0.5 text-[10px] font-semibold text-brand-accent">
              {label as string}
            </div>
          </Html>
        </group>
      ))}

      {/* Moving Stylized 3D Commercial Semi-Truck */}
      <group ref={truckRef}>
        {/* Cargo Trailer */}
        <mesh position={[0, 0.22, -0.22]}>
          <boxGeometry args={[0.28, 0.28, 0.62]} />
          <meshStandardMaterial
            color="#0B2E38"
            emissive="#1DBF9F"
            emissiveIntensity={0.35}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
        {/* Truck Cab */}
        <mesh position={[0, 0.19, 0.22]}>
          <boxGeometry args={[0.26, 0.22, 0.22]} />
          <meshStandardMaterial
            color="#35D6B2"
            emissive="#1DBF9F"
            emissiveIntensity={0.65}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
        {/* Headlight glow */}
        <pointLight position={[0, 0.2, 0.45]} intensity={0.9} distance={1.5} color="#35D6B2" />
        {/* Floating Live Vehicle Tag */}
        <Html position={[0, 0.62, 0]} center distanceFactor={7.5} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-brand-accent/60 bg-[#071B22]/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-glow">
            <Navigation className="h-3 w-3 text-brand-accent" />
            <span>SG-TRK-104 · 78 km/h · GT06 LIVE</span>
          </div>
        </Html>
      </group>

      {/* Telemetry Pulse Ring Under Moving Vehicle */}
      <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.24, 0.31, 32]} />
        <meshBasicMaterial color="#35D6B2" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>

      {/* Orbital GPS Satellite Above */}
      <group ref={satRef} position={[0, 2.25, -0.3]}>
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 0.32, 16]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Solar Wings */}
        <mesh position={[-0.42, 0, 0]}>
          <boxGeometry args={[0.55, 0.02, 0.22]} />
          <meshStandardMaterial color="#1DBF9F" emissive="#1DBF9F" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.42, 0, 0]}>
          <boxGeometry args={[0.55, 0.02, 0.22]} />
          <meshStandardMaterial color="#1DBF9F" emissive="#1DBF9F" emissiveIntensity={0.5} />
        </mesh>
        <Html position={[0, 0.36, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-1 whitespace-nowrap rounded-full border border-brand-teal/40 bg-[#071B22]/90 px-2.5 py-0.5 text-[10px] font-semibold text-brand-teal">
            <Radio className="h-3 w-3 animate-pulse" />
            <span>GPS · TCP Socket &lt; 2s</span>
          </div>
        </Html>
      </group>

      {/* Signal Cone */}
      <mesh ref={beamRef}>
        <coneGeometry args={[0.65, 2.1, 24, 1, true]} />
        <meshBasicMaterial
          color="#35D6B2"
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Sparkles count={45} scale={[6, 3.5, 5]} size={1.8} speed={0.3} color="#35D6B2" />
    </group>
  );
}

export default function NexusFleetScene() {
  return (
    <div
      className="relative h-[330px] w-full overflow-hidden rounded-2xl border border-brand-teal/25 bg-[#041217] sm:h-[370px]"
      role="img"
      aria-label="SheikhGo Nexus 3D Live GPS Vehicle Route and Satellite Telemetry Simulation"
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 3.1, 4.9], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 3]} intensity={1.5} color="#35D6B2" />
        <TelemetryFleetStage />
      </Canvas>
    </div>
  );
}
