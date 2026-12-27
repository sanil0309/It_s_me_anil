"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { board, dropIn, inView } from "@/animations/variants";
import { BrandIcon } from "@/components/icons/brand-icon";
import { SkillEffect } from "@/components/skill-effects";
import { skillGroups, type Skill } from "@/data/content";

export function Skills() {
  const [active, setActive] = useState<Skill>(skillGroups[0].skills[0]);

  return (
    <section id="skills" className="section">
      <div className="shell">
        <h2 className="heading">Technical skills</h2>
        <p className="mt-4 max-w-xl text-lg text-mist">Press a key to see what each one does.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
          <motion.div variants={board} initial="hidden" whileInView="show" viewport={inView} className="glass grid gap-6 rounded-3xl p-4 pb-7 sm:p-7 sm:pb-9">
            {skillGroups.map((group) => (
              <div key={group.title} role="group" aria-label={group.title}>
                <h3 className="mb-3 font-sans font-medium text-mist">{group.title}</h3>
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {group.skills.map((skill) => (
                    <motion.div key={skill.id} variants={dropIn}>
                      <button
                        type="button"
                        className="key skill-key sm:!aspect-[1.35]"
                        style={{ "--accent": skill.color } as React.CSSProperties}
                        data-pressed={active.id === skill.id}
                        aria-pressed={active.id === skill.id}
                        onClick={() => setActive(skill)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(skill)}
                      >
                        <BrandIcon name={skill.id} size={34} />
                        <span className="text-[0.95rem] sm:text-base">{skill.name}</span>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          <div className="glass order-first overflow-hidden rounded-3xl lg:order-none lg:sticky lg:top-28" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
                <div className="bg-abyss/60 px-10 py-5 sm:p-9">
                  <SkillEffect id={active.id} color={active.color} />
                </div>
                <div className="px-6 py-4 sm:px-9 sm:py-8">
                  <h3 className="flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
                    <span style={{ color: active.color }}>
                      <BrandIcon name={active.id} size={28} />
                    </span>
                    {active.name}
                  </h3>
                  <p className="mt-2 min-h-[3.5rem] text-lg text-mist">{active.note}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
