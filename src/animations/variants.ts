import type { Variants } from "framer-motion";

const ease = [0.2, 0.9, 0.3, 1] as const;

/** Keys drop into the board. */
export const board: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
export const dropIn: Variants = {
  hidden: { opacity: 0, y: -26 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 22 } },
};

/** Project cards swing up from the page like a lid. */
export const lid: Variants = {
  hidden: { opacity: 0, rotateX: -14, y: 40 },
  show: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.8, ease } },
};

export const inView = { once: true, amount: 0.25 } as const;
