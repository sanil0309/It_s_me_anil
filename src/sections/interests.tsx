"use client";

import { Blocks, Braces, Layers, Lightbulb, Network, Server } from "lucide-react";
import { motion } from "framer-motion";
import { interests } from "@/data/content";

const icons = [Braces, Blocks, Server, Layers, Network, Lightbulb];

export function Interests() {
  return (
    <section id="interests" className="section !pt-0">
      <div className="shell">
        <h2 className="heading">Areas of interest</h2>
        <ul className="mt-8 grid border-t border-line md:grid-cols-2 md:gap-x-14">
          {interests.map((name, i) => {
            const Icon = icons[i];
            return (
              <li key={name} className="group relative flex items-center gap-5 border-b border-line py-6">
                <motion.span
                  className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-electric"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: [0, 1, 0.12] }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 1.1, delay: (i % 2) * 0.12 }}
                />
                <Icon size={30} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-cyan transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" />
                <span className="font-display text-[clamp(1.25rem,2.4vw,1.65rem)] font-medium leading-tight">{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
