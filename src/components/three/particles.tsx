"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, Color, type ShaderMaterial } from "three";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute float aSeed;
  varying float vSeed;
  varying float vFade;
  void main() {
    vec3 p = position;
    float span = 6.4;
    p.y = mod(p.y + uTime * (0.05 + aSeed * 0.12) + 1.8, span) - 1.8;
    p.x += sin(uTime * 0.3 + aSeed * 40.0) * 0.14;
    vSeed = aSeed;
    vFade = smoothstep(-1.8, -0.8, p.y) * (1.0 - smoothstep(3.4, 4.6, p.y));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uScale * (0.02 + aSeed * 0.035) / -mv.z;
  }
`;
const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uA;
  uniform vec3 uB;
  varying float vSeed;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    float twinkle = 0.6 + 0.4 * sin(uTime * 1.4 + vSeed * 60.0);
    gl_FragColor = vec4(mix(uA, uB, step(0.68, vSeed)), a * a * vFade * twinkle * 0.85);
  }
`;

/** All motion runs on the GPU, so the cost per frame is one uniform. */
export function Particles({ count }: { count: number }) {
  const material = useRef<ShaderMaterial>(null);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = Math.random() * 6.4 - 1.8;
      positions[i * 3 + 2] = Math.random() * -5.5 + 2;
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, [count]);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uScale: { value: 1000 }, uA: { value: new Color("#58b8ff") }, uB: { value: new Color("#a98bff") } }),
    [],
  );

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    m.uniforms.uTime.value += Math.min(delta, 0.1);
    m.uniforms.uScale.value = size.height * dpr * 1.6;
  });

  return (
    <points frustumCulled={false} raycast={() => null}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}
