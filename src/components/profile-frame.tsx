"use client";

import Image from "next/image";
import { site } from "@/data/site";
import { useTilt } from "@/hooks/use-tilt";

/** Layers sit at different depths, so the frame separates from the photo as it tilts. */
export function ProfileFrame() {
  const tilt = useTilt(18);
  return (
    <div className="frame-float mx-auto w-[min(76vw,21rem)] lg:w-full lg:max-w-[23rem]">
      <div {...tilt} className="tilt relative aspect-[4/5]">
        <div className="absolute -inset-5 rounded-[2.2rem] bg-electric/35 blur-3xl" style={{ transform: "translateZ(-60px)" }} />
        <div className="absolute inset-0 rounded-[1.75rem] border-2 border-violet/70" style={{ transform: "translateZ(-34px) translate(30px, 30px)" }} />
        <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-panel">
          <Image src={site.profileImage} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 23rem, 76vw" className="object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] border-2 border-cyan/80 shadow-[0_0_28px_rgb(88_225_255/0.35),inset_0_0_28px_rgb(88_225_255/0.18)]" style={{ transform: "translateZ(42px)" }} />
      </div>
    </div>
  );
}
