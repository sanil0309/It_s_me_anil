"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer } from "@react-three/drei";
import type { LanguageId } from "@/data/programs";
import { CameraRig } from "./camera-rig";
import { FloatingObjects } from "./floating-objects";
import { Particles } from "./particles";
import { Workstation } from "./workstation";

type Props = {
  language: LanguageId;
  wide: boolean;
  still: boolean;
  onReady: () => void;
  onFinished: () => void;
  onSelect: () => void;
};

function ReadySignal({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    if (++frames.current === 2) onReady();
  });
  return null;
}

export default function HeroCanvas({ language, wide, still, onReady, onFinished, onSelect }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // No frames are drawn while the hero is off screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrap.current) observer.observe(wrap.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={!visible ? "never" : still ? "demand" : "always"}
        dpr={wide ? [1, 1.75] : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 32, near: 0.1, far: 40, position: [0, 1.75, 9] }}
      >
        <ambientLight intensity={0.9} color="#b9c6ff" />
        <directionalLight position={[-3, 5, 4]} intensity={2.4} color="#dbe5ff" />
        <directionalLight position={[4, 3, -4]} intensity={2.2} color="#7c5cff" />
        <spotLight position={[0, 5, 2.5]} angle={0.6} penumbra={1} intensity={50} color="#b4ccff" />
        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={5} color="#9cc4ff" position={[-4, 3, 2]} scale={[3, 5, 1]} />
          <Lightformer form="rect" intensity={4} color="#9a7bff" position={[5, 2, 0]} scale={[2, 5, 1]} />
          <Lightformer form="rect" intensity={1.6} color="#b9ccff" position={[0, 4, 6]} scale={[8, 3, 1]} />
          <Lightformer form="ring" intensity={1.4} color="#58e1ff" position={[0, 5, -2]} scale={3} />
        </Environment>

        <CameraRig wide={wide} still={still} />
        <group rotation-y={-0.2}>
          <Workstation language={language} still={still} onFinished={onFinished} onSelect={onSelect} />
          <FloatingObjects lite={!wide} />
        </group>
        <Particles count={wide ? 620 : 200} />
        <AdaptiveDpr pixelated={false} />
        <ReadySignal onReady={onReady} />
        {still && <SettleFrames />}
      </Canvas>
    </div>
  );
}

/** In reduced motion only a few frames are drawn, enough for the camera to settle. */
function SettleFrames() {
  const n = useRef(0);
  useFrame(({ invalidate }) => {
    if (n.current++ < 4) invalidate();
  });
  return null;
}
