"use client";

import { motion } from "framer-motion";

const years = ["First year", "Second year", "Third year", "Fourth year"];
const current = 1;

export function Education() {
  return (
    <section id="education" className="section bg-deep">
      <div className="shell">
        <h2 className="heading">Education</h2>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h3 className="max-w-2xl text-[clamp(1.5rem,3.2vw,2.3rem)] font-medium leading-tight">B.Tech Computer Science and Engineering</h3>
          <p className="text-lg text-mist">Second-year student</p>
        </div>
        <ol className="mt-10 grid gap-0 sm:grid-cols-4">
          {years.map((year, i) => {
            const state = i < current ? "Completed" : i === current ? "In progress" : "Ahead";
            return (
              <li key={year} aria-current={i === current ? "step" : undefined} className="relative flex gap-5 pb-9 last:pb-0 sm:block sm:pb-0">
                <div className="absolute bottom-0 left-[9px] top-0 w-1 overflow-hidden bg-line sm:inset-x-0 sm:bottom-auto sm:top-[9px] sm:h-1 sm:w-auto">
                  {i <= current && (
                    <motion.div
                      className="h-full w-full origin-top bg-electric sm:origin-left"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.7, delay: i * 0.6, ease: "easeInOut" }}
                      style={i === current ? { maskImage: "linear-gradient(135deg, #000 35%, transparent 65%)" } : undefined}
                    />
                  )}
                </div>
                <span
                  className={
                    i === current
                      ? "relative z-10 block size-[22px] shrink-0 rounded-md bg-cyan shadow-[0_0_26px_#58e1ff]"
                      : i < current
                        ? "relative z-10 block size-[22px] shrink-0 rounded-md bg-electric"
                        : "relative z-10 block size-[22px] shrink-0 rounded-md border-2 border-[#5468ae] bg-deep"
                  }
                />
                <div className="sm:mt-5">
                  <p className="font-display text-xl font-medium leading-none">{year}</p>
                  <p className={i === current ? "mt-2 text-cyan" : "mt-2 text-mist"}>{state}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
