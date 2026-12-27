"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { learning } from "@/data/content";

function Branch({ item, index, progress }: { item: (typeof learning)[number]; index: number; progress: MotionValue<number> }) {
  const at = (index + 0.25) / learning.length;
  const draw = useTransform(progress, [at, at + 0.14], [0, 1]);
  const lit = useTransform(progress, [at + 0.1, at + 0.15], [0, 1]);
  return (
    <li className="relative flex min-h-32 items-center pl-24 sm:pl-40">
      <svg viewBox="0 0 160 128" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-24 sm:w-40" aria-hidden="true">
        <path d="M24 0V6C24 50 60 64 150 64" fill="none" stroke="#2a3870" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <motion.path d="M24 0V6C24 50 60 64 150 64" fill="none" stroke="#9a7bff" strokeWidth="3" style={{ pathLength: draw }} />
      </svg>
      <span className="absolute left-[4.9rem] top-1/2 size-5 -translate-y-1/2 rounded-full border-[3px] border-[#5468ae] bg-abyss sm:left-[8.6rem]">
        <motion.span className="absolute -inset-[3px] rounded-full bg-violet shadow-[0_0_20px_#9a7bff]" style={{ opacity: lit }} />
      </span>
      <div className="py-5 pl-3 sm:pl-6">
        <p className="font-code text-[0.95rem] text-cyan">learn/{item.branch}</p>
        <p className="mt-1 text-xl font-medium leading-snug sm:text-2xl">{item.text}</p>
      </div>
    </li>
  );
}

/** The learning journey as a Git graph: every topic is a branch that is still open. */
export function Learning() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const full = useTransform(scrollYProgress, () => 1);
  const progress = reduced ? full : smooth;

  return (
    <section id="learning" className="section bg-deep">
      <div className="shell grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="heading">Currently learning</h2>
          <p className="mt-5 max-w-md text-lg text-mist">Drawn the way Git draws history. Each topic is a branch off the main line, and all five are still open.</p>
        </div>
        <div ref={ref} className="relative">
          <div className="absolute inset-y-0 left-[calc(6rem*24/160-1.5px)] w-[3px] rounded bg-line sm:left-[calc(10rem*24/160-1.5px)]" />
          <motion.div style={{ scaleY: progress }} className="absolute inset-y-0 left-[calc(6rem*24/160-1.5px)] w-[3px] origin-top rounded bg-electric shadow-[0_0_16px_#3b7bff] sm:left-[calc(10rem*24/160-1.5px)]" />
          <ol>
            {learning.map((item, i) => (
              <Branch key={item.branch} item={item} index={i} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
