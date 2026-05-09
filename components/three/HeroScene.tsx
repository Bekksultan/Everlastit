"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  MeshDistortMaterial,
  Sphere,
  Stars,
  TorusKnot,
} from "@react-three/drei";
import * as THREE from "three";

function MorphSphere() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.12;
    ref.current.rotation.y = state.clock.elapsedTime * 0.18;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={ref} args={[1.6, 96, 96]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#22d3ee"
          attach="material"
          distort={0.45}
          speed={1.6}
          roughness={0.1}
          metalness={0.85}
          emissive="#0e7490"
          emissiveIntensity={0.4}
        />
      </Sphere>
    </Float>
  );
}

function OrbitTorus() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.z = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
      <TorusKnot ref={ref} args={[0.7, 0.18, 200, 32]} position={[2.4, 0.6, -1]}>
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.9}
          roughness={0.15}
          emissive="#7e22ce"
          emissiveIntensity={0.3}
        />
      </TorusKnot>
    </Float>
  );
}

function FloatingCube() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.rotation.x = state.clock.elapsedTime * 0.25;
  });
  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh ref={ref} position={[-2.6, -0.7, -0.5]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color="#3b82f6"
          metalness={0.9}
          roughness={0.2}
          emissive="#1e40af"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} color="#ffffff" />
        <pointLight position={[-5, -3, -5]} intensity={1.6} color="#22d3ee" />
        <pointLight position={[5, 3, -3]} intensity={1.4} color="#a855f7" />

        <Stars
          radius={50}
          depth={40}
          count={1800}
          factor={3}
          saturation={0}
          fade
          speed={1}
        />

        <MorphSphere />
        <OrbitTorus />
        <FloatingCube />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
