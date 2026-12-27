"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Color, Object3D, type InstancedMesh } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { keyBus } from "@/lib/key-bus";

const row = (...codes: string[]) => codes.map((c) => [c, 1] as [string, number]);
const letters = (s: string) => row(...[...s].map((l) => `Key${l}`));

/** Every row adds up to 15 units, like a real 60% board. */
const layout: [string, number][][] = [
  [...row("Escape", ...[..."1234567890"].map((d) => `Digit${d}`), "Minus", "Equal"), ["Backspace", 2]],
  [["Tab", 1.5], ...letters("QWERTYUIOP"), ...row("BracketLeft", "BracketRight"), ["Backslash", 1.5]],
  [["CapsLock", 1.75], ...letters("ASDFGHJKL"), ...row("Semicolon", "Quote"), ["Enter", 2.25]],
  [["ShiftLeft", 2.25], ...letters("ZXCVBNM"), ...row("Comma", "Period", "Slash"), ["ShiftRight", 2.75]],
  [["ControlLeft", 1.25], ["MetaLeft", 1.25], ["AltLeft", 1.25], ["Space", 6.25], ["AltRight", 1.25], ["MetaRight", 1.25], ["ContextMenu", 1.25], ["ControlRight", 1.25]],
];

const UNIT = 0.1;
const GAP = 0.014;
const HEIGHT = 0.06;
const signature = new Set(["KeyA", "KeyN", "KeyI", "KeyL"]);

const keys = layout.flatMap((cells, r) => {
  let x = -7.5;
  return cells.map(([code, width]) => {
    const key = { code, width, x: (x + width / 2) * UNIT, z: (r - 2) * UNIT };
    x += width;
    return key;
  });
});
const indexByCode = new Map(keys.map((k, i) => [k.code, i]));

export function Keyboard() {
  const mesh = useRef<InstancedMesh>(null);
  const travel = useRef({ now: new Float32Array(keys.length), hold: new Float32Array(keys.length), dirty: true });
  const invalidate = useThree((s) => s.invalidate);
  const dummy = useMemo(() => new Object3D(), []);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 2, 0.14), []);
  const tint = useMemo(
    () => ({ base: keys.map((k) => new Color(signature.has(k.code) ? "#18a8ff" : k.width > 1 ? "#333f70" : "#465387")), lit: new Color("#8af0ff"), temp: new Color() }),
    [],
  );

  const place = () => {
    const m = mesh.current;
    if (!m) return;
    keys.forEach((k, i) => {
      const t = travel.current.now[i];
      dummy.position.set(k.x, 0.062 - t * 0.032, k.z);
      dummy.scale.set(k.width * UNIT - GAP, HEIGHT, UNIT - GAP);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, tint.temp.copy(tint.base[i]).lerp(tint.lit, t * 0.85));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  };

  useLayoutEffect(place);

  useEffect(() => {
    const off = keyBus.subscribe((code) => {
      const i = indexByCode.get(code);
      if (i === undefined) return;
      travel.current.hold[i] = 0.09;
      invalidate();
    });
    // The visitor's own keyboard drives the same keys.
    const onKey = (e: KeyboardEvent) => keyBus.press(e.code);
    window.addEventListener("keydown", onKey);
    return () => {
      off();
      window.removeEventListener("keydown", onKey);
    };
  }, [invalidate]);

  useFrame((_, delta) => {
    const { now, hold } = travel.current;
    let moving = false;
    for (let i = 0; i < now.length; i++) {
      const target = hold[i] > 0 ? 1 : 0;
      if (hold[i] > 0) hold[i] -= delta;
      if (now[i] !== target) {
        now[i] += (target - now[i]) * Math.min(1, delta * (target ? 45 : 14));
        if (Math.abs(target - now[i]) < 0.01) now[i] = target;
        moving = true;
      }
    }
    if (moving) {
      place();
      // Keeps key presses working when frames are drawn on demand (reduced motion).
      invalidate();
    }
  });

  const press = (e: ThreeEvent<PointerEvent>) => {
    if (e.instanceId === undefined) return;
    travel.current.hold[e.instanceId] = 0.12;
    invalidate();
  };

  return (
    <group position={[-0.12, 0, 0.5]} rotation-x={0.06}>
      <RoundedBox args={[1.58, 0.05, 0.58]} radius={0.022} position={[0, 0.025, 0]}>
        <meshStandardMaterial color="#2a3a80" metalness={0.6} roughness={0.4} />
      </RoundedBox>
      <instancedMesh ref={mesh} args={[geometry, undefined, keys.length]} onPointerMove={press} onPointerDown={press} frustumCulled={false}>
        <meshStandardMaterial roughness={0.5} metalness={0.1} emissive="#1b3c9c" emissiveIntensity={0.12} />
      </instancedMesh>
    </group>
  );
}
