"use client";

import { AdditiveBlending, CanvasTexture } from "three";

let shared: CanvasTexture | null = null;

function glowTexture() {
  if (shared) return shared;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.42)");
  g.addColorStop(0.7, "rgba(255,255,255,0.09)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  shared = new CanvasTexture(canvas);
  return shared;
}

/** Soft light bloom as a sprite: far cheaper than a post-processing pass. */
export function Glow({ color, opacity, size, position }: { color: string; opacity: number; size: number; position?: [number, number, number] }) {
  return (
    <sprite scale={size} position={position} raycast={() => null}>
      <spriteMaterial map={glowTexture()} color={color} opacity={opacity} transparent blending={AdditiveBlending} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}
