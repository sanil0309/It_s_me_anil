"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace } from "three";
import { programs, type LanguageId } from "@/data/programs";
import { charToCode, keyBus } from "@/lib/key-bus";
import { drawScreen, SCREEN_H, SCREEN_W } from "@/lib/screen";

type Props = { language: LanguageId; still: boolean; onFinished: () => void; onSelect: () => void };

const CHARS_PER_SECOND = 21;
const HOLD_SECONDS = 6;

export function Monitor({ language, still, onFinished, onSelect }: Props) {
  const invalidate = useThree((s) => s.invalidate);
  const progress = useRef({ language: "" as string, clock: 0, typed: 0, output: -1, caret: true, done: false });

  const { ctx, texture, font } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = SCREEN_W;
    canvas.height = SCREEN_H;
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 8;
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim();
    return { ctx: canvas.getContext("2d")!, texture: map, font: `${family || "monospace"}, monospace` };
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  // With reduced motion the finished program is shown at once.
  useEffect(() => {
    if (!still) return;
    const paint = () => {
      const p = programs[language];
      drawScreen(ctx, p, p.code.length, p.output.length, false, font);
      texture.needsUpdate = true;
      invalidate();
    };
    paint();
    document.fonts.load(`500 24px ${font}`).then(paint).catch(() => {});
  }, [still, language, ctx, font, texture, invalidate]);

  useEffect(() => {
    document.fonts.load(`500 24px ${font}`).catch(() => {});
  }, [font]);

  useFrame((_, delta) => {
    if (still) return;
    const s = progress.current;
    const program = programs[language];
    if (s.language !== language) {
      Object.assign(s, { language, clock: 0, typed: 0, output: -1, done: false });
    }
    s.clock += Math.min(delta, 0.1);

    const length = program.code.length;
    const typed = Math.min(length, Math.floor(s.clock * CHARS_PER_SECOND));
    const after = s.clock - length / CHARS_PER_SECOND;
    const output = after < 0.6 ? -1 : Math.min(program.output.length, Math.floor((after - 0.6) / 0.35));
    const caret = typed < length || Math.floor(s.clock * 2) % 2 === 0;

    if (typed !== s.typed || output !== s.output || caret !== s.caret || s.clock < 0.2) {
      if (typed > s.typed) {
        const code = charToCode(program.code[typed - 1]);
        if (code) keyBus.press(code);
      }
      if (output === 0 && s.output === -1) keyBus.press("Enter");
      Object.assign(s, { typed, output, caret });
      drawScreen(ctx, program, typed, output, caret, font);
      texture.needsUpdate = true;
    }
    if (!s.done && after > HOLD_SECONDS) {
      s.done = true;
      onFinished();
    }
  });

  return (
    <group position={[-0.12, 0, -0.42]}>
      <group position={[0, 1.12, 0]} rotation-x={-0.03}>
        <RoundedBox args={[2.4, 1.6, 0.09]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#5b6794" metalness={0.6} roughness={0.35} />
        </RoundedBox>
        <mesh
          position={[0, 0, 0.047]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <planeGeometry args={[2.3, 2.3 * (SCREEN_H / SCREEN_W)]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0, 0.25, -0.1]}>
        <boxGeometry args={[0.16, 0.5, 0.05]} />
        <meshStandardMaterial color="#66739f" metalness={0.6} roughness={0.35} />
      </mesh>
      <RoundedBox args={[0.8, 0.035, 0.42]} radius={0.015} position={[0, 0.018, -0.02]}>
        <meshStandardMaterial color="#66739f" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      <pointLight position={[0, 0.85, 0.7]} color="#5f9dff" intensity={5} distance={4} decay={1.8} />
    </group>
  );
}
