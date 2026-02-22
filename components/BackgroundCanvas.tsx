"use client";

import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";

function IceParticles({ count = 8000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3 + 0] = (Math.random() - 0.5) * 14;
      arr[i3 + 1] = (Math.random() - 0.5) * 8;
      arr[i3 + 2] = -Math.random() * 20;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
    ref.current.rotation.x += delta * 0.005;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#cfefff"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={1}
      />
    </Points>
  );
}

export default function BackgroundCanvas() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <fog attach="fog" args={["#05070b", 5, 22]} />
        <ambientLight intensity={0.6} />
        <IceParticles count={15000} />
      </Canvas>

      {/* subtle luxury fade */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
    </div>
  );
}
