"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, type PerspectiveCamera } from "three";

/**
 * Frames the desk for any viewport, then adds pointer parallax and a slow
 * rise as the visitor scrolls out of the hero.
 */
export function CameraRig({ wide, still }: { wide: boolean; still: boolean }) {
  const pointer = useRef({ x: 0, y: 0 });
  const eased = useRef({ x: 0, y: 0, scroll: 0 });
  const size = useThree((s) => s.size);

  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still]);

  useFrame(({ camera, clock }, delta) => {
    const cam = camera as PerspectiveCamera;
    const e = eased.current;
    const scroll = still ? 0 : Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    // Touch screens have no pointer, so the desk sways gently instead.
    const sway = wide || still ? 0 : Math.sin(clock.elapsedTime * 0.45) * 0.55;
    e.x = MathUtils.damp(e.x, pointer.current.x + sway, 3, delta);
    e.y = MathUtils.damp(e.y, pointer.current.y, 3, delta);
    e.scroll = MathUtils.damp(e.scroll, scroll, 6, delta);

    // Space the desk needs, in world units, inside the part of the canvas it owns.
    const share = wide ? 0.6 : 1;
    const aspect = size.width / size.height;
    const tan = Math.tan(MathUtils.degToRad(cam.fov / 2));
    const distance = Math.max((wide ? 5.05 : 4.9) / (2 * tan * aspect * share), (wide ? 4.9 : 4.3) / (2 * tan));

    cam.position.set(e.x * 0.75, 1.75 - e.y * 0.4 + e.scroll * 1.6, distance + 0.4 + e.scroll * 1.2);
    cam.lookAt(0, 0.62 - e.scroll * 0.5, 0);
    // Slide the picture sideways without changing perspective, leaving room for the text.
    if (wide) cam.setViewOffset(size.width, size.height, -size.width * 0.215, 0, size.width, size.height);
    else cam.clearViewOffset();
  });
  return null;
}
