"use client";

import { useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import type { Group } from "three";

/** Spins faster while the pointer is on it. */
function Spinner({ children, speed = 0.25, ...props }: ThreeElements["group"] & { speed?: number }) {
  const ref = useRef<Group>(null);
  const boost = useRef(1);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed * boost.current;
    ref.current.rotation.x += delta * speed * 0.6 * boost.current;
    boost.current += (1 - boost.current) * Math.min(1, delta * 1.5);
  });
  return (
    <group {...props} onPointerMove={() => (boost.current = 14)}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

const nodes: [number, number, number][] = [
  [0, 0.5, 0], [-0.42, 0, 0.1], [0.42, 0, -0.1], [-0.66, -0.5, 0.05], [-0.2, -0.5, 0.18], [0.2, -0.5, -0.18], [0.66, -0.5, -0.05],
];
const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

/** A binary tree with a traversal running through it. */
function BinaryTree() {
  const group = useRef<Group>(null);
  const order = [3, 1, 4, 0, 5, 2, 6];
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.6;
    const at = Math.floor(clock.elapsedTime * 1.6) % (order.length + 2);
    group.current.children.forEach((child, i) => {
      if (i >= nodes.length) return;
      const target = order[at] === i ? 1.7 : 1;
      child.scale.setScalar(child.scale.x + (target - child.scale.x) * 0.12);
    });
  });
  return (
    <group ref={group} scale={0.72}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.085, 24, 16]} />
          <meshStandardMaterial color="#8fdcff" emissive="#2f8dff" emissiveIntensity={0.8} roughness={0.25} />
        </mesh>
      ))}
      {edges.map(([a, b]) => (
        <Line key={`${a}${b}`} points={[nodes[a], nodes[b]]} color="#5f86ff" lineWidth={1.5} transparent opacity={0.75} />
      ))}
    </group>
  );
}

export function FloatingObjects({ lite }: { lite: boolean }) {
  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.7} position={[-1.95, 2.0, -0.5]}>
        <BinaryTree />
      </Float>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.9} position={[2.0, 2.05, -0.4]}>
        <Spinner>
          <mesh>
            <icosahedronGeometry args={[0.3, 0]} />
            <meshPhysicalMaterial color="#7d9dff" metalness={0.25} roughness={0.12} clearcoat={1} flatShading />
          </mesh>
          <mesh scale={1.35}>
            <icosahedronGeometry args={[0.3, 0]} />
            <meshBasicMaterial color="#58e1ff" wireframe transparent opacity={0.45} />
          </mesh>
        </Spinner>
      </Float>
      {!lite && (
          <Float speed={1.8} floatIntensity={0.8} position={[1.15, 2.32, -1.1]}>
            <Spinner speed={0.35}>
              <mesh>
                <torusGeometry args={[0.2, 0.07, 20, 48]} />
                <meshPhysicalMaterial color="#9a7bff" metalness={0.4} roughness={0.18} clearcoat={1} />
              </mesh>
            </Spinner>
          </Float>
      )}
    </group>
  );
}
