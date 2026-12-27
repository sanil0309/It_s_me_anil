"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { type Group } from "three";
import type { LanguageId } from "@/data/programs";
import { Glow } from "./glow";
import { Keyboard } from "./keyboard";
import { Monitor } from "./monitor";

function Fan({ y, color }: { y: number; color: string }) {
  const blades = useRef<Group>(null);
  useFrame((_, delta) => {
    if (blades.current) blades.current.rotation.z -= delta * 5;
  });
  return (
    <group position={[0, y, 0]}>
      <mesh>
        <torusGeometry args={[0.155, 0.013, 8, 40]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <group ref={blades}>
        {Array.from({ length: 7 }, (_, i) => (
          <group key={i} rotation-z={(i / 7) * Math.PI * 2}>
            <mesh position={[0.075, 0, 0]} rotation={[0.5, 0, 0.35]}>
              <boxGeometry args={[0.11, 0.045, 0.006]} />
              <meshStandardMaterial color="#5a6ec4" emissive={color} emissiveIntensity={0.22} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function Tower() {
  return (
    <group position={[1.66, 0.62, -0.22]} rotation-y={-0.22}>
      <RoundedBox args={[0.56, 1.22, 1]} radius={0.035} smoothness={4}>
        <meshStandardMaterial color="#4b5788" metalness={0.55} roughness={0.35} />
      </RoundedBox>
      <group position={[0, 0, 0.51]}>
        <mesh>
          <planeGeometry args={[0.46, 1.1]} />
          <meshStandardMaterial color="#070c24" roughness={0.6} />
        </mesh>
        <group position-z={0.012}>
          <Fan y={0.36} color="#58e1ff" />
          <Fan y={0} color="#6f8dff" />
          <Fan y={-0.36} color="#a585ff" />
        </group>
        <mesh position-z={0.035}>
          <planeGeometry args={[0.48, 1.13]} />
          <meshPhysicalMaterial color="#9fc0ff" transparent opacity={0.1} roughness={0.05} metalness={0.2} clearcoat={1} depthWrite={false} />
        </mesh>
      </group>
      <pointLight position={[0, 0, 0.95]} color="#8f74ff" intensity={1.5} distance={2.4} decay={1.8} />
    </group>
  );
}

function Steam() {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    group.current?.children.forEach((child, i) => {
      const t = (clock.elapsedTime * 0.28 + i / 4) % 1;
      child.position.set(Math.sin(t * 5 + i) * 0.03, 0.2 + t * 0.4, 0);
      child.scale.setScalar(0.1 + t * 0.2);
    });
  });
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((i) => (
        <Glow key={i} color="#9fbcff" opacity={0.13} size={1} />
      ))}
    </group>
  );
}

function Mug() {
  return (
    <group position={[-1.32, 0, 0.42]}>
      <mesh position-y={0.11}>
        <cylinderGeometry args={[0.095, 0.085, 0.22, 32, 1, true]} />
        <meshStandardMaterial color="#4a78ff" roughness={0.35} side={2} />
      </mesh>
      <mesh position-y={0.18} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.09, 32]} />
        <meshStandardMaterial color="#2b1a16" roughness={0.3} />
      </mesh>
      <mesh position={[-0.1, 0.11, 0]}>
        <torusGeometry args={[0.055, 0.015, 10, 24]} />
        <meshStandardMaterial color="#4a78ff" roughness={0.35} />
      </mesh>
      <Steam />
    </group>
  );
}

function Books() {
  const books: [number, string, number][] = [
    [0.09, "#7a5cf0", 0.1],
    [0.07, "#2f6bff", -0.06],
    [0.08, "#1fa8d8", 0.16],
  ];
  return (
    <group position={[-1.62, 0, -0.36]}>
      {books.map(([h, color, turn], i) => {
        const y = books.slice(0, i).reduce((sum, b) => sum + b[0], 0) + h / 2;
        return (
          <group key={color} position-y={y} rotation-y={turn}>
            <RoundedBox args={[0.46, h, 0.62]} radius={0.012}>
              <meshStandardMaterial color={color} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0.012, 0, 0.006]}>
              <boxGeometry args={[0.45, h * 0.7, 0.62]} />
              <meshStandardMaterial color="#dfe6ff" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Workstation(props: { language: LanguageId; still: boolean; onFinished: () => void; onSelect: () => void }) {
  return (
    <group>
      <Glow color="#2f6bff" opacity={0.55} size={5.6} position={[-0.1, 1.15, -1]} />
      <Glow color="#8a5cff" opacity={0.4} size={3.4} position={[1.7, 0.7, -1.1]} />

      <RoundedBox args={[4.3, 0.1, 1.95]} radius={0.045} smoothness={4} position={[0, -0.05, 0]}>
        <meshStandardMaterial color="#5f6da0" metalness={0.3} roughness={0.42} />
      </RoundedBox>
      {/* Light strip under the desk edge */}
      <mesh position={[0, -0.115, 0.92]}>
        <boxGeometry args={[4.05, 0.016, 0.016]} />
        <meshBasicMaterial color="#58e1ff" toneMapped={false} />
      </mesh>
      {[-1.95, 1.95].map((x) => (
        <group key={x} position={[x, -0.72, 0]}>
          <mesh>
            <boxGeometry args={[0.08, 1.26, 0.08]} />
            <meshStandardMaterial color="#5b6794" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position-y={-0.62}>
            <boxGeometry args={[0.1, 0.05, 1.5]} />
            <meshStandardMaterial color="#5b6794" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Desk mat, mouse and everything on top */}
      <RoundedBox args={[2.5, 0.012, 0.8]} radius={0.006} position={[0.12, 0.006, 0.5]}>
        <meshStandardMaterial color="#18214a" roughness={0.95} />
      </RoundedBox>
      <group position={[1.0, 0.045, 0.52]}>
        <mesh scale={[0.075, 0.045, 0.12]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial color="#2c3c86" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.043, -0.045]}>
          <boxGeometry args={[0.012, 0.012, 0.04]} />
          <meshBasicMaterial color="#58e1ff" toneMapped={false} />
        </mesh>
      </group>
      <Monitor {...props} />
      <Keyboard />
      <Tower />
      <Mug />
      <Books />

      {/* Platform */}
      <mesh position={[0, -1.4, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[2.9, 72]} />
        <meshStandardMaterial color="#10183c" metalness={0.2} roughness={0.75} />
      </mesh>
      {[2.9, 2.55].map((r, i) => (
        <mesh key={r} position={[0, -1.39, 0]} rotation-x={-Math.PI / 2}>
          <torusGeometry args={[r, i ? 0.004 : 0.012, 6, 120]} />
          <meshBasicMaterial color={i ? "#5a6fd0" : "#3b7bff"} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
