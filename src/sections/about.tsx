"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ProfileFrame } from "@/components/profile-frame";
import { about } from "@/data/content";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(progress, range, ["#7485bb", "#e9efff"]);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** The text lights up word by word as it is read. */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const total = about.join(" ").split(" ").length;
  const starts = about.map((_, p) => about.slice(0, p).join(" ").split(" ").filter(Boolean).length);

  return (
    <section id="about" className="section">
      <div className="shell grid items-center gap-16 lg:grid-cols-[22rem_1fr] lg:gap-24">
        <ProfileFrame />
        <div>
          <h2 className="heading">About me</h2>
          <div ref={ref} className="mt-8 max-w-[40rem] space-y-6 text-[clamp(1.2rem,2.1vw,1.55rem)] font-medium leading-snug">
            {about.map((paragraph, p) => (
              <p key={p}>
                {reduced
                  ? paragraph
                  : paragraph.split(" ").map((word, i) => {
                      const at = (starts[p] + i) / total;
                      return (
                        <Word key={i} progress={scrollYProgress} range={[at, Math.min(1, at + 0.06)]}>
                          {word}
                        </Word>
                      );
                    })}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
