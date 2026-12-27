"use client";

import { useState } from "react";
import { BriefcaseBusiness, BrainCircuit, GitPullRequest, Rocket, Wrench } from "lucide-react";
import { goals } from "@/data/content";
import { cx } from "@/lib/utils";

const icons = [Rocket, BrainCircuit, Wrench, GitPullRequest, BriefcaseBusiness];

/** Five keys side by side. The pressed one widens to show its goal in full. */
export function Goals() {
  const [open, setOpen] = useState(0);
  return (
    <section id="goals" className="section">
      <div className="shell">
        <h2 className="heading">Career goals</h2>
        <ul className="mt-10 grid gap-4 lg:flex lg:h-[23rem]">
          {goals.map((goal, i) => {
            const Icon = icons[i];
            const active = open === i;
            return (
              <li key={goal.short} className={cx("min-w-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.2,0.9,0.3,1)]", active ? "lg:grow-[3.4]" : "lg:grow", "lg:basis-0")}>
                <button
                  type="button"
                  aria-pressed={active}
                  aria-label={goal.text}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                  className={cx(
                    "glass relative flex h-full w-full items-center gap-5 overflow-hidden rounded-2xl p-5 text-left transition-colors duration-300 lg:items-start lg:p-6",
                    active && "lg:!border-cyan/60 lg:!bg-[#1a3fae]/60",
                  )}
                >
                  <Icon aria-hidden="true" strokeWidth={1.5} className={cx("size-9 shrink-0 text-cyan transition-transform duration-500 lg:size-11", active && "lg:scale-125 lg:translate-x-1 lg:translate-y-1")} />
                  <span className="text-lg font-medium leading-snug lg:hidden">{goal.text}</span>
                  <span aria-hidden="true" className={cx("absolute bottom-6 left-6 hidden rotate-180 whitespace-nowrap font-display text-2xl font-medium transition-opacity duration-200 [writing-mode:vertical-rl] lg:block", active && "opacity-0")}>
                    {goal.short}
                  </span>
                  <span aria-hidden="true" className={cx("absolute bottom-6 left-6 hidden w-[21rem] font-display text-[1.7rem] font-medium leading-tight transition-opacity duration-300 lg:block xl:w-[24rem]", active ? "opacity-100 delay-200" : "opacity-0")}>
                    {goal.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
